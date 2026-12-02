# Build With Responsive Dimensions

Exact LearnWorlds activity title: **Build With Responsive Dimensions**

Estimated duration: 15–25 minutes.

## Objectives

Reactive window dimensions, fixed/relative sizing, portrait/landscape and proportional layout.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m04/ResponsiveLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Replace fixed width/height constants with useWindowDimensions.
2. Show rounded live width and height in dp.
3. Use side-by-side layout only if width >= 600 dp and width > height; otherwise stack.
4. In a row use 45% image width, flexible copy, centered alignment and a 16 dp gap.
5. Image height is 35% of window height, clamped to 120–280 dp. Keep contain and scrolling.

## Expected behavior and visual target

390x844: stacked, image 280 dp. 844x390: side by side, image 136.5 dp. 540x320: stacked, image 120 dp. Readout and layout update when the real window changes.

~~~text
Portrait/narrow: [image]
                 [copy]
Wide landscape: [image 45%] [copy]
~~~

## Verification checklist

- [ ] Compare both sides of 600 dp.
- [ ] A wide portrait window stays stacked.
- [ ] A short window scrolls.
- [ ] Verify live dimensions change on resize.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
