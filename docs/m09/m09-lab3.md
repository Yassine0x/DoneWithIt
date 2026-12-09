# Set Up Custom Snippets

Module/lab: **M09.3**. Branch: **m09**. Estimated completion: **15 minutes**.

## Learning objectives

Use Custom Snippets to Work Faster. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Set Up Custom Snippets** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- .vscode/react-native.code-snippets
- src/labs/m09/SnippetPracticeLab.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/AppTextInput.tsx
- src/components/Icon.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

Workspace snippet JSON entries: scope, prefix, body:string[], description. PracticeCardProps: label:string, onPress:()=>void. Controlled title is a local string.

## Complete actual student starter source

### .vscode/react-native.code-snippets

~~~json
{
  "Native screen": {
    "scope": "typescriptreact",
    "prefix": "dwi-screen",
    "description": "Typed native screen; expand into an empty TSX file.",
    "body": [
      "// TODO M09.3.1: write this snippet body with placeholders, mirrored tab stops and final cursor position."
    ]
  },
  "Component with props": {
    "scope": "typescriptreact",
    "prefix": "dwi-props",
    "description": "Typed actionable component; expand into an empty TSX file.",
    "body": [
      "// TODO M09.3.2: write this snippet body with placeholders, mirrored tab stops and final cursor position."
    ]
  },
  "Controlled input": {
    "scope": "typescriptreact",
    "prefix": "dwi-input",
    "description": "Controlled native input; expand into an empty TSX file.",
    "body": [
      "// TODO M09.3.3: write this snippet body with placeholders, mirrored tab stops and final cursor position."
    ]
  }
}
~~~

### src/labs/m09/SnippetPracticeLab.tsx

~~~tsx
import AppText from '../../components/AppText';
import LabPage from '../../provided/LabPage';
export default function SnippetPracticeLab() {
  // TODO M09.3.4: expand the three snippets into separate new empty TSX files, compare and consolidate imports here.
  // TODO M09.3.5: demonstrate typed props callback and controlled title feedback on this screen.
  return <LabPage><AppText variant="title">Snippet practice</AppText>
    <AppText>Starter: create workspace snippets, then build your comparison here.</AppText>
  </LabPage>;
}
~~~

## Numbered implementation tasks

1. Complete dwi-screen: typed native functional component and StyleSheet.create.
2. Complete dwi-props: typed reusable component with props and callback. Use mirrored component-name tab stops.
3. Complete dwi-input: local controlled TextInput pattern. Each snippet needs a typescriptreact scope, description, meaningful placeholders, numbered tab stops and final $0 cursor.
4. In three new empty TSX files, trigger each prefix with IntelliSense/Ctrl+Space or Insert Snippet. Step with Tab, inspect output and consolidate imports when copying into the practice file. Delete scratch files afterwards or keep them outside the deliverable.
5. Build the practice screen to demonstrate a typed callback and controlled title feedback. In another editor, manually type equivalent patterns and compare; no extension is required.

TODO identifiers: M09.3.1, M09.3.2, M09.3.3, M09.3.4, M09.3.5.

## Measurable acceptance criteria and representative scenarios

- Parse snippet JSON without comments or trailing commas.
- Expand all three into empty TSX files, replace placeholders with valid identifiers, then typecheck.
- Open practice screen, type title and press typed-props button; feedback updates.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Snippets are text templates, not automatic refactors. Start in an empty file to avoid duplicate imports/default exports. ${1:Name} is a placeholder, $1 mirrors it, and $0 is the final cursor.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Snippets are text templates, not automatic refactors. Start in an empty file to avoid duplicate imports/default exports. ${1:Name} is a placeholder, $1 mirrors it, and $0 is the final cursor. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

## Technical verification

~~~powershell
node --version
npm ci
npx expo lint
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
npx expo start
~~~

Use mock data. See the module verification document for inherited diagnostics and checks actually executed.

## Exact Git staging, commit and push instructions

First follow [the fork transition guide](../STUDENT_WORKFLOW_M06_M09.md). Confirm origin points to your own fork. Stage only this lab editable files:

~~~powershell
git status --short
git add -- ".vscode/react-native.code-snippets" "src/labs/m09/SnippetPracticeLab.tsx"
git diff --cached
git commit -m "Complete M09.3 Set Up Custom Snippets"
git push -u origin m09
~~~

Do not push to upstream. Do not force push or discard other lab work.
