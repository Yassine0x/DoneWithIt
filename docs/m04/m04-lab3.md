# Build Complex Flexbox Layouts

Exact LearnWorlds activity title: **Build Complex Flexbox Layouts**

Estimated duration: 25–35 minutes.

## Objectives

flexWrap, alignContent, flexBasis, flexGrow, flexShrink and diagnosing overflow.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m04/AdvancedFlexboxLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Case 1: wrap chips in a row with an 8 dp gap.
2. Case 2: preserve the 80 dp image; make text fill and shrink within remaining width using basis, grow and shrink.
3. Case 3: both cells have basis 160 dp and shrink 1. Grow factors are 1 for A and 2 for B.
4. Case 4: keep 280 dp stage, 40%-wide / 40 dp-high items; wrap rows and distribute lines across vertical space using alignContent.
5. Compare narrow/wide windows. Grow ratios apply to surplus after bases, not total widths.

## Expected behavior and visual target

Chips wrap; text stays beside the image; both cells shrink below combined bases and B receives twice the surplus above them. Case 4 has at least three lines and free space between lines.

~~~text
1 [Chair] [Light]
  [Books] ...
2 [80dp image] [flexible copy]
3 [basis + 1 share] [basis + 2 shares]
4 | [A] [B] |
  |         |
  | [C] [D] |
  |         |
  | [E] [F] |
~~~

## Verification checklist

- [ ] Test narrow and wide windows.
- [ ] Case 4 has multiple lines even on a wide window.
- [ ] Last line sits near stage bottom.
- [ ] Distinguish alignContent from alignItems.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
