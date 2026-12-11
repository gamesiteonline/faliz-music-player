# FALIZ MUSIC source rebuild plan

The supplied ZIP is the source of truth for this rebuild. It contains two complete implementations: the Vite/React app under `src/`, which is the source-faithful Preview application, and the Flutter Android package under `flutter_app/`, which remains the native Android implementation from the archive. The managed project keeps the fixed Expo Mobile shell only as the platform adapter required by WebDev; it does not replace the supplied React app with a newly invented product surface.

The Preview route now loads the archive's original `src/App.tsx`, `src/context/MusicContext.tsx`, database and metadata services, Web Audio engine, all screens and modals, Liquid Glass primitives, bottom navigation, artwork, and local file import flow. The source's IndexedDB persistence, local audio import, queue, favorites, playlists, profile, synchronized LRC lyric parsing, 5-band Web Audio EQ, playback speed, shuffle/repeat, sleep timer, artwork cache, folder exclusions, and settings behavior are preserved. A generated Tailwind stylesheet is only a build adapter for the original `src/index.css`; the source components and behavior remain unchanged except for TypeScript compatibility around the browser-only `webkitdirectory` attribute and the unused Vite entrypoint import extension.

The native Expo route is retained only because Managed Mobile cannot execute Flutter or Vite DOM code on Android. It is not presented as a replacement for the supplied app. For an Android release using the archive's complete native implementation, use `flutter_app/` with its documented Flutter toolchain and package configuration outside this fixed managed Preview runtime.

## Source mapping

- `source/App.tsx`: original application shell and navigation state.
- `source/context/MusicContext.tsx`: original library, playback, queue, playlist, settings, and persistence orchestration.
- `source/services/`: original IndexedDB, metadata parser, Web Audio engine, and browser media behavior.
- `source/components/`: original home, library, playlists, settings, now playing, modals, rows, artwork, and Liquid Glass navigation.
- `source/assets/` and `public/src/assets/`: original supplied FALIZ artwork.
- `flutter_app/` in the original ZIP remains the native Android source package.
