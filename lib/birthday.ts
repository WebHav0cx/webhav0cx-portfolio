const birthdayDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function birthdayDateLabel(date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    day: "2-digit",
    month: "long",
  }).format(date);
}

export function birthdayYear(date = new Date()): string {
  const parts = birthdayDate.formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  return Number(value("month")) === 1 && Number(value("day")) === 3
    ? (value("year") ?? "")
    : "";
}
