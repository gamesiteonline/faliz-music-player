# FALIZ MUSIC implementation plan

## Product direction

FALIZ MUSIC is an offline-first mobile music player for Android and Expo Go, adapted from the supplied FALIZ source archive and branded for Gamesiteonline in Tanzania. The managed Expo Router / React Native / TypeScript starter remains the runtime foundation. The app will be honest about its scope: no sample tracks are shipped and the managed build presents a polished local-library empty state rather than claiming MediaStore scanning.

## Design

- **Design Movement:** Neon liquid-glass listening lounge: translucent dark surfaces, electric violet highlights, soft bloom, and strong album-art framing.
- **Core Principles:** one-handed portrait ergonomics; high contrast around the active track; quiet depth instead of dense chrome; every control should have an obvious press target.
- **Color Philosophy:** near-black plum surfaces make artwork and purple/cyan accents feel luminous, while a warm white text scale keeps long listening sessions readable.
- **Layout Paradigm:** a vertical listening dashboard with a hero “session” panel, horizontally scrolling collection rails, and a persistent mini-player above a floating bottom tab bar.
- **Signature Elements:** violet-to-cyan gradient glow; frosted rounded cards with hairline borders; FALIZ artwork used as both brand anchor and empty-library invitation.
- **Interaction Philosophy:** taps should reveal intent immediately through color/opacity response; empty states teach the next action; playback actions stay close to the thumb.
- **Animation:** use short opacity/scale transitions for cards and mini-player state changes; avoid distracting motion in the listening surface; keep web preview stable and native-friendly.
- **Typography System:** platform system sans for maximum Expo compatibility; uppercase micro-labels with tracking for metadata, larger semibold titles for hierarchy, and compact numeric labels for player time.
- **Brand Essence:** a private, expressive music shelf for listeners who want their local library to feel like a premium player; **luminous, personal, grounded**.
- **Brand Voice:** direct and calm. Example lines: “Your library, your atmosphere.” and “Bring a track in to start the session.”
- **Wordmark & Logo:** use the supplied FALIZ MUSIC icon artwork as the app mark, with the wordmark rendered as a compact uppercase label rather than a generic hero heading.
- **Signature Brand Color:** electric violet `#A855F7`, paired with cyan `#22D3EE` for playback progress.

## Implementation approach

Use shared local state in `lib/music-state.tsx` backed by AsyncStorage for profile name, favorites, playlists, history, playback preferences, queue, and current track. Keep the initial catalog empty, with a local import affordance represented by an honest “Add local tracks” action. Build the home experience in `app/(tabs)/index.tsx`, add Library, Playlists, and Settings routes under the same tab navigator, and add a dedicated `app/player.tsx` route for the full-screen player. A small shared component layer under `components/faliz-ui.tsx` keeps glass cards, artwork, track rows, and the mini-player consistent. Native audio can be connected behind a future adapter; the current managed UI exposes all playback controls without pretending that unsupported filesystem/MediaStore capabilities are complete.

Use the supplied icon, default cover, and hero backdrop under `assets/images/`. Update Expo branding references and app metadata with Gamesiteonline attribution. Keep the platform-generated application identifier unchanged.

## Project structure

- `app/(tabs)/_layout.tsx`: four primary tabs and shared tab-bar styling.
- `app/(tabs)/index.tsx`: home dashboard, session hero, empty library, recent/favorites/playlists rails, and mini-player.
- `app/(tabs)/library.tsx`: search, browse filters, sort controls, track rows, and import CTA.
- `app/(tabs)/playlists.tsx`: local playlist list and creation flow.
- `app/(tabs)/settings.tsx`: profile editor, playback preferences, storage/privacy notes, and app info.
- `app/player.tsx`: full-screen now-playing view, transport controls, queue, repeat/shuffle, and sleep timer entry point.
- `lib/music-state.tsx`: local persistence and playback-oriented state transitions.
- `components/faliz-ui.tsx`: visual primitives and reusable music controls.
- `assets/images/`: supplied FALIZ icon and artwork.
- `plan.md` / `TODO.md`: approved design and delivery outcomes.

## Material and runtime constraints

Managed Mobile uses Expo SDK 58, Expo Router, React Native, TypeScript, NativeWind-compatible components, Metro on 8081, and the starter API on 3000. The project uses local persistence only for this product surface; no external credentials or third-party APIs are needed. Preview is web-based and does not verify Android-only MediaStore or notification behavior.
