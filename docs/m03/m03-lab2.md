# Implement User Interactions

Exact LearnWorlds activity title: **Implement User Interactions**

Estimated duration: 25–30 minutes.

## Objectives

Event handlers, onPress, core Button, Pressable feedback, Alert, local state and accessible interaction.

## Prerequisites and starting state

M02 JSX, functions and TypeScript; basic axes for advanced Flexbox. No earlier lab completion required. Supplied product content, assets, preview and provider are complete. Starters render before TODOs are finished.

## Starting files and files to modify

- src/labs/m03/InteractionsLab.tsx

Read src/provided/product.ts and docs/ASSETS.md as needed. Modify listed exercise files only; keep the selector unchanged. Integration screens are independent.

## Tasks

1. Show details opens Alert.alert with product name and description.
2. Add favorite boolean state, initially false; toggle with a functional state updater.
3. Use a Pressable style callback for opacity feedback while held. Show a distinct saved style and label.
4. Expose button role, Toggle favorite label and selected accessibility state.
5. Reserve locally asks Cancel / Reserve. Cancel changes nothing; Reserve changes visible local feedback only.

## Expected behavior and visual target

Details opens a dialog. Favorite toggles both ways. Cancel preserves No reservation yet.; Reserve shows Reserved in this preview only. Returning to the menu resets local state.

~~~text
[chair]
[Show details: Button]
[Favorite: Pressable]
[Reserve locally: Button]
Feedback
~~~

## Verification checklist

- [ ] Dismiss the details dialog.
- [ ] Toggle twice; hold then release to inspect pressed feedback.
- [ ] Inspect screen-reader selected state.
- [ ] Test Cancel and Reserve separately; reopen to verify reset.
- [ ] npx expo lint and npx tsc --noEmit succeed.
- [ ] Assets load offline; imports resolve.
- [ ] Record device platform and window sizes. Export alone does not validate appearance.

## Optional extension

Explain an alternative implementation and its tradeoff without adding a dependency. Keep required behavior intact.
