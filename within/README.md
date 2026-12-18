# RSS7 — THE UNIVERSE WITHIN

Independent preview, eight scenes. Open index.html in a WebGL2 browser or serve this directory over HTTPS. No bundler, dependencies, keys, tracking, network calls to external services or generative API.

Scroll / swipe vertically to travel in either direction. Horizontal touch drag or mouse drag changes view. Use 1–8, arrow keys, the right rail or scene menu to navigate, Space to pause, Home for Galaxy. Auto Play loops. Full screen is offered only when the browser exposes the API. Audio is opt-in, synthesized locally.

## Rendering

- engine.js handles WebGL2 state, procedural particles, staggered program compilation, resolution and input. Two intermediate framebuffers support the orbital and water transitions. A separate reduced-resolution gas buffer preserves sharp point sprites. AUTO adapts to frame intervals. HIGH and ULTRA lock quality.
- space.js integrates density and extinction through a rotating three-arm disk with a seeded volume texture. Point sprites share the camera and rotate through depth. The nebula and streaks respond to speed.
- world.js analytically intersects spheres and Saturn's ring plane. Surface shading, cloud motion, night illumination, the plasma and the asteroid belt are stylized. Diameters, orbits, lighting and times are art-directed, not astronomical data.
- The sea uses displaced trochoidal waves, fine procedural ripples, Fresnel shading, a re-intersected curved breaking sheet and ballistic spray. This is an analytic surface, not a fluid simulation. Underwater caustics and bubbles are procedural. A separate render of the galaxy is refracted through the drop. The timeline wraps at eight without resetting simulation time.
- style.css and index.html provide the minimal Japanese / English interface. Reduced motion starts paused.

## Asset credits

coast.js is a locally rasterized 2048 × 1024 mask from Natural Earth, 1:110m physical land, public domain. Source https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson . Terms https://www.naturalearthdata.com/about/terms-of-use/ . No third-party photographs, videos, fonts, shaders or audio files are bundled. All other graphics and sound are computed locally. System fonts are used.
