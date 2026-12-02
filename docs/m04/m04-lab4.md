# Build the Welcome and Image Screens

Exact LearnWorlds activity title: **Build the Welcome and Image Screens**

Estimated duration: 30–40 minutes.

## Objectives

ImageBackground, resize modes, responsive flow, absolute overlays and safe areas in retained screens.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/screens/WelcomeScreen.tsx
- src/screens/ImageViewingScreen.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Welcome: fill available space with local welcome-room ImageBackground and cover.
2. Add the check mark, DoneWithIt wordmark and Good things deserve another chapter. tagline on a readable surface.
3. Keep brand and Login/Register visual areas in normal flow with flexible spacing and short-window scrolling. Actions are at least 48 dp high and at most 480 dp wide.
4. Protect left/right/bottom; preview owns top. Label actions coming later; implement no authentication.
5. Viewer: dark flex surface and local chair image using contain; preserve the entire image.
6. Add Close/Delete visual placeholders as top overlays at inset + 16 dp. Delete nothing. Keep caption in normal flow with bottom inset.
7. Preview each screen independently; neither imports the other.

## Expected behavior and visual target

Welcome shows room background, identity and two visible placeholders; short windows scroll. Viewer shows complete chair on dark surface with safe overlays. Back to exercises stays outside both screens.

~~~text
Welcome:                 Viewer:
[brand / tagline]        [Close]    [Delete]
[room background]        [whole chair]
[Login placeholder]      [dark surface]
[Register placeholder]   [caption / inset]
~~~

## Verification checklist

- [ ] Both preview entries work independently.
- [ ] No login, registration or deletion occurs.
- [ ] Check short/wide windows, insets and enlarged text.
- [ ] Viewer uses contain; background uses cover.
- [ ] Welcome actions stay in flow.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.

## Preserved course API: ImageBackground

Android execution emitted an ImageBackground deprecation warning. It is retained because this lab explicitly requires it and runs on the preserved baseline. [Current React Native guidance](https://reactnative.dev/docs/imagebackground) prefers a View with an absolutely positioned Image for future work. Discuss this before teaching; no migration is silently included in this exercise.

