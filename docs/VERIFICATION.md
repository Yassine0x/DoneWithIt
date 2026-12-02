# Verification — student M04

Executed with Node 24.23.0 / npm 11.21.3 on 2026-12-03. Checked code commit: 93ad249. Later documentation-only commits do not change this code.

| Command | Result |
| --- | --- |
| npm ci | PASS, exit 0 |
| npx expo lint | PASS, exit 0 |
| npx tsc --noEmit | PASS, exit 0 |
| npx expo-doctor | WARNING/exit 1: 19/20; Expo ~58.1.1 recommended, installed 58.0.26 retained as requested |
| npx expo export --platform android | PASS, exit 0 |

No existing lockfile package version changed from M02. Dependencies were added only for safe areas and lint. npm audit reports 4 findings: 1 critical cross-spawn, and 3 moderate entries (minimatch, @expo/fingerprint, expo). No automatic audit fix or SDK upgrade was applied. Review before classroom distribution; do not treat a successful export as a security clearance.

ADB found no attached Android device/emulator. Native rendering, interactions, screen-reader behavior, safe areas and rotation have not been tested on Android or iOS. Local PNG files were inspected visually; this is not a native screen test. Follow per-lab device checklists before teaching.
