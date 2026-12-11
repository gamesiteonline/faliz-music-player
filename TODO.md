# FALIZ MUSIC source rebuild delivery

- [x] **Use the supplied source package as canonical** — Copy the ZIP's React `src/` application, including its original shell, context, screens, components, services, styles, and artwork; keep the ZIP's `flutter_app/` implementation as the native Android source package.
- [x] **Faithful Preview integration** — Route managed Preview to the supplied React app rather than the earlier generated Expo replacement, with the original Liquid Glass navigation, home/library/playlists/settings flows, now-playing modal, queue, favorites, profile, and collection detail interactions.
- [x] **Supplied local music behavior** — Preserve the archive's browser file/folder import trigger, IndexedDB persistence, metadata extraction, artwork and LRC handling, Web Audio playback engine, media-session controls, queue transitions, shuffle/repeat, and local playlist operations.
- [x] **Supplied settings behavior** — Preserve the archive's playback preferences, 5-band EQ presets and controls, bass boost, stereo virtualizer, sleep timer, folder exclusions, artwork cache, appearance, privacy, and app information surfaces.
- [x] **Branding** — Use the exact FALIZ icon and artwork from the ZIP in the managed project branding slots and source asset paths; retain Gamesiteonline identity from the supplied source.
- [x] **Validation** — `pnpm check`, `pnpm lint`, `pnpm test`, and `CI=1 pnpm exec expo export --platform web` pass after source integration.
- [ ] **Native Android release** — Build the supplied `flutter_app/` outside the fixed managed Expo Preview runtime with the Flutter/Android toolchain; this is not run inside the managed Sandbox.
