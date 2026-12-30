type Point = { x: number; y: number };
type FlightBounds = { left: number; width: number; height: number };

const between = (min: number, max: number) => min + Math.random() * (max - min);
const integer = (min: number, max: number) => Math.floor(between(min, max + 1));
const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));
const point = (value: Point) => `${value.x.toFixed(3)} ${value.y.toFixed(3)}`;
const along = (origin: Point, angle: number, distance: number): Point => ({
  x: origin.x + Math.cos(angle) * distance,
  y: origin.y + Math.sin(angle) * distance,
});

/** Generate one continuous flight, with a variable number of bends and complete circular loops. */
export function createRocketFlight(
  bounds: FlightBounds,
  previous: string | null,
) {
  const compact = bounds.width < 700;
  const maneuvers = integer(compact ? 3 : 4, compact ? 6 : 8);
  const loops = integer(1, Math.min(3, maneuvers - 1));
  let direction = Math.random() < 0.5 ? 1 : -1;
  if (`${direction}:${maneuvers}:${loops}` === previous) direction *= -1;
  const signature = `${direction}:${maneuvers}:${loops}`;
  const radiusLimit = Math.min(bounds.height * 0.25, bounds.width * 0.17, 100);
  const margin = radiusLimit + 24;
  const toLocalX = (screenX: number) => screenX - bounds.left;
  const heading = direction === 1 ? 0 : Math.PI;
  const start: Point = {
    x: toLocalX(direction === 1 ? -140 : bounds.width + 140),
    y: bounds.height * between(0.2, 0.8),
  };
  const commands = [`M ${point(start)}`];
  let current = start;
  let tangent = heading;

  // Estimate length with short samples once, for consistent speed across longer flights.
  let length = 0;
  const curve = (control1: Point, control2: Point, end: Point) => {
    commands.push(`C ${point(control1)}, ${point(control2)}, ${point(end)}`);
    let sample = current;
    for (let index = 1; index <= 16; index++) {
      const t = index / 16;
      const u = 1 - t;
      const next = {
        x:
          u ** 3 * current.x +
          3 * u ** 2 * t * control1.x +
          3 * u * t ** 2 * control2.x +
          t ** 3 * end.x,
        y:
          u ** 3 * current.y +
          3 * u ** 2 * t * control1.y +
          3 * u * t ** 2 * control2.y +
          t ** 3 * end.y,
      };
      length += Math.hypot(next.x - sample.x, next.y - sample.y);
      sample = next;
    }
    current = end;
  };
  const connect = (end: Point, endTangent: number) => {
    const distance = Math.hypot(end.x - current.x, end.y - current.y);
    const handle = Math.min(distance * 0.38, radiusLimit * 1.6);
    curve(
      along(current, tangent, handle),
      along(end, endTangent, -handle),
      end,
    );
    tangent = endTangent;
  };

  const sequence = Array.from(
    { length: maneuvers },
    (_, index) => index < loops,
  );
  for (let index = sequence.length - 1; index > 0; index--) {
    const swap = integer(0, index);
    [sequence[index], sequence[swap]] = [sequence[swap], sequence[index]];
  }
  for (let index = 0; index < maneuvers; index++) {
    const progress = (index + 1) / (maneuvers + 1);
    const screenX = clamp(
      (direction === 1 ? progress : 1 - progress) * bounds.width +
        between(-0.03, 0.03) * bounds.width,
      margin,
      bounds.width - margin,
    );
    if (sequence[index]) {
      const radius = between(radiusLimit * 0.65, radiusLimit);
      const center = {
        x: toLocalX(screenX),
        y: between(radius + 22, bounds.height - radius - 22),
      };
      const spin = Math.random() < 0.5 ? 1 : -1;
      const entryHeading = heading + between(-0.2, 0.2);
      let angle = entryHeading - (spin * Math.PI) / 2;
      const entry = along(center, angle, radius);
      connect(entry, entryHeading);
      // Four cubic quarter-circles close precisely and preserve the incoming tangent.
      const handle = ((radius * 4) / 3) * Math.tan(Math.PI / 8);
      for (let quarter = 0; quarter < 4; quarter++) {
        const nextAngle = angle + (spin * Math.PI) / 2;
        const end = quarter === 3 ? entry : along(center, nextAngle, radius);
        curve(
          along(current, angle + (spin * Math.PI) / 2, handle),
          along(end, nextAngle + (spin * Math.PI) / 2, -handle),
          end,
        );
        angle = nextAngle;
      }
      tangent = entryHeading;
    } else {
      connect(
        { x: toLocalX(screenX), y: bounds.height * between(0.12, 0.88) },
        heading + between(-0.85, 0.85),
      );
    }
  }
  connect(
    {
      x: toLocalX(direction === 1 ? bounds.width + 160 : -160),
      y: bounds.height * between(0.1, 0.9),
    },
    heading,
  );

  const speed = compact ? 190 : 320;
  return {
    path: `path("${commands.join(" ")}")`,
    duration: clamp((length / speed) * 1000, 7000, 16000),
    signature,
    loops,
    turns: maneuvers - loops,
  };
}
