# Hero artwork

The hero uses typography and the personal introduction, with no portrait or engineering emblem. The generated emblem SVG and its decorative frame have been removed. The separate rocket remains as the hero animation.

## Previous avatar (unused)

`rick-avatar.jpg` is the same Rick Sanchez avatar supplied by the user, retrieved at 460 × 460 pixels rather than the attached 64 × 64 thumbnail.

Source: https://avatars.githubusercontent.com/u/74178944?s=1024&v=4

The source returns a 460 × 460 original even when a larger size is requested. This is a higher-resolution match, not a claimed 1080p/4K original or an AI restoration. Rick Sanchez is a character from _Rick and Morty_; the image is the user’s chosen avatar, not a photograph of the portfolio owner.

The Rick Sanchez image is retained as an unused previous asset. It is not displayed or fetched by the website and is excluded from Vercel deployment.

A separate decorative rocket makes a generated flight on page load, with a variable number of bends and full clockwise or anticlockwise circles, then exits the opposite side. Session storage avoids repeating the preceding combination of direction and manoeuvre counts when available. Geometry is randomized throughout. Flights include a pause/resume control; scrolling does not replay them. Reduced-motion visitors do not see the flight.

Earlier rope and explosion assets are retained for reference under [`effects/`](effects/README.md). Neither is displayed or fetched by the website.

Automatically captured project landing pages are documented in [`previews/README.md`](previews/README.md).
