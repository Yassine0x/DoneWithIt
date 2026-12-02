# Solve Flexbox Layout Exercises

Exact LearnWorlds activity title: **Solve Flexbox Layout Exercises**

Estimated duration: 35–40 minutes.

## Objectives

Main/cross axes, default column, direction, justifyContent, alignItems, alignSelf, flex and gaps.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m04/FlexboxLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Case 1: center the square on both axes inside its 160 dp stage.
2. Case 2: row with A and B at opposite horizontal ends and vertically centered.
3. Case 3: column with 8 dp gap and left alignment; only B aligns right.
4. Case 4: row with 8 dp gap; divide content width after padding/gap in a 1:2 ratio.
5. Edit only center, row, column, self, share, one and two styles. Keep provided sizes.

## Expected behavior and visual target

Four independent results: centered A; opposite row ends; only B at right; B twice as wide as A after spacing.

~~~text
1 |     A     |
2 | A       B |
3 | A         |
  |         B |
4 | AAA BBBBBB|
~~~

## Verification checklist

- [ ] Each case works independently.
- [ ] No absolute positioning.
- [ ] Case 4 gap remains on narrow windows.
- [ ] Explain why alignSelf affects only B.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
