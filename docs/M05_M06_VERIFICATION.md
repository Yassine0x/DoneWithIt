# M06 — Starter verification

Prepared on 7–8 December 2026 with Node24.23.0 / npm11.21.3. Verified source commit: 423598afac63. Later commits only add documentation.

| Command | Result |
| --- | --- |
| npm ci | exit0 |
| npx expo lint | exit0, no lint errors |
| npx tsc --noEmit | exit0 |
| npx expo-doctor | exit1, 19/20 checks: recommends Expo~58.1.1; reference58.0.26 intentionally preserved |
| npx expo export --platform android | exit0 |

Every starter entry opened successfully in Expo Go58.0.6 on the existing Android API35 emulator and returned through Back to exercises. Supplied ClassroomFonts loads the bundled icon font with the public Expo useFonts API before the menu. The current module's TODOs are intentionally unfinished; this is a starter render check, not a claim that its exercise requirements are already implemented.

Known preserved npm findings:1 critical cross-spawn and3 moderate entries (minimatch and propagated Expo entries). No automatic audit fix or SDK upgrade. No iOS or complete screen-reader validation. Run the per-lab behavioral checklists on your available device after implementing the TODOs.

The module is independent of your previous exercise work. In M06 the completed M05 components are supplied as explicitly permitted prerequisites. No private corrections, solution tags, teacher screenshots or private history are provided here.
