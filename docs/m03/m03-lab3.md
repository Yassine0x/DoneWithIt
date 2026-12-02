# Apply Styling and Platform Adaptations

Exact LearnWorlds activity title: **Apply Styling and Platform Adaptations**

Estimated duration: 15–25 minutes.

## Objectives

StyleSheet, dp, Platform.OS, Platform.select and modern safe-area handling.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m03/PlatformLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Use SafeAreaView from react-native-safe-area-context for left, right and bottom; the preview header owns top.
2. Show Platform.OS and conditional collection guidance; implement no real sharing.
3. Choose System font on iOS, sans-serif on Android and a fallback via Platform.select.
4. Use a rounded 1 dp bordered iOS panel and a more angular 2 dp teal bordered Android panel. Include a default branch.
5. Avoid fixed status-bar heights and duplicate SafeAreaProvider.

## Expected behavior and visual target

Panel clears bottom/side system areas, shows platform and a justified treatment. One available platform is sufficient.

~~~text
[provided top-safe header]
| inset [collection panel] inset |
[bottom safe area]
~~~

## Verification checklist

- [ ] Verify the available platform label and treatment.
- [ ] Inspect bottom and side safe areas.
- [ ] Review unavailable platform branches in code.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
