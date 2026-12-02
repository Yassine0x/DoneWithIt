# Build Basic UI Components

Exact LearnWorlds activity title: **Build Basic UI Components**

Estimated duration: 20–25 minutes.

## Objectives

Compose View, Text and Image; JSX props, local assets, dimensions, resizeMode and image accessibility.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m03/CoreComponentsLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Import Image and sampleProduct from ../../provided/product.
2. Replace the placeholder with a View containing DoneWithIt heading, product image, name, price and description.
3. Use full available image width and a 220 dp height with contain.
4. Use StyleSheet.create with 24 dp padding, readable text sizes and vertical spacing.
5. Add an image description; put visible copy inside Text.

## Expected behavior and visual target

DoneWithIt / complete chair / Blue reading chair / EUR 45 / description. Short screens scroll via supplied infrastructure.

~~~text
[DoneWithIt]
[ complete chair ]
Blue reading chair
EUR 45
Description
~~~

## Verification checklist

- [ ] All five content elements appear.
- [ ] Image has dimensions and an accessible description.
- [ ] Works offline.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
