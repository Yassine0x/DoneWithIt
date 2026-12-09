# Improve the Messages Screen

Module/lab: **M09.1**. Branch: **m09**. Estimated completion: **20 minutes**.

## Learning objectives

Handle Chevrons and Long Text Cleanly. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Improve the Messages Screen** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/ListItem.tsx

## Read-only supplied resources

- App.tsx
- app.json
- assets/images/blue-chair.png
- assets/images/desk-lamp.png
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/Icon.tsx
- src/data/longMessages.ts
- src/data/marketplace.ts
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/exercises.ts
- src/screens/MessagesScreen.tsx
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

Preserve ListItemProps: title, subtitle?, image?, icon?, onPress?, selected?. Add optional showChevron, titleNumberOfLines and subtitleNumberOfLines. Message keeps stable id/title/subtitle/image.

## Complete actual student starter source

### src/components/ListItem.tsx

~~~tsx
import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type ListItemProps = {
  title: string; subtitle?: string; image?: ImageSourcePropType; icon?: IconName;
  onPress?: () => void; selected?: boolean; showChevron?: boolean; titleNumberOfLines?: number; subtitleNumberOfLines?: number;
};
export default function ListItem({ title, subtitle, image, icon, onPress, selected = false }: ListItemProps) {
  // TODO M09.1.1: accept optional chevron and line-limit props without breaking existing callers.
  // TODO M09.1.2: constrain flexible text, preserve fixed media and add tail ellipses.
  // TODO M09.1.3: render a decorative trailing chevron only on actionable rows when requested.
  const content = (
    <View style={[styles.row, selected && styles.selected]}>
      {image ? <Image source={image} style={styles.image} resizeMode="cover" accessible={false} /> :
        icon ? <Icon name={icon} /> : null}
      <View style={styles.copy}>
        <AppText style={styles.title}>{title}</AppText>
        {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
      </View>
    </View>
  );
  return onPress ? (
    <Pressable onPress={onPress} accessibilityRole="button"
      accessibilityLabel={subtitle ? title + '. ' + subtitle : title} accessibilityState={{ selected }}
      style={({ pressed }) => pressed && styles.pressed}>
      {content}
    </Pressable>
  ) : content;
}
const styles = StyleSheet.create({
  row: { minHeight: 72, flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, gap: 12, backgroundColor: theme.colors.surface },
  image: { width: 56, height: 56, borderRadius: 28 },
  copy: { flex: 1, gap: theme.spacing.xs },
  title: { fontWeight: '600' }, subtitle: { color: theme.colors.muted },
  selected: { backgroundColor: theme.colors.selected }, pressed: { opacity: 0.65 },
});
~~~

## Numbered implementation tasks

1. Accept new optional chevron and line-limit props with defaults of false, 1 and 2, preserving the existing public interface.
2. Keep the image 56×56 with no shrinking, a flexible text region with minWidth 0, title/subtitle tail ellipses and configurable line limits.
3. Render a decorative trailing chevron only when showChevron and onPress are both present. Preserve callback/selection semantics. The supplied screen retains swipe/visible Mark read and a full-message modal; do not remove that alternative to truncation.

TODO identifiers: M09.1.1, M09.1.2, M09.1.3.

## Measurable acceptance criteria and representative scenarios

- Inspect the first three extremely long messages at narrow and wide widths and large fonts. Text must not push out the image/chevron.
- Select a row, read full selected message and close. All content remains available.
- Use visible Mark read and swipe action; feedback and selection still work.
- Check a non-actionable ListItem never gets a chevron even if showChevron is requested.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Give the text region the remaining space and prevent media from shrinking. A chevron is a decorative affordance; the row remains the accessible button.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Give the text region the remaining space and prevent media from shrinking. A chevron is a decorative affordance; the row remains the accessible button. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/ListItem.tsx"
git diff --cached
git commit -m "Complete M09.1 Improve the Messages Screen"
git push -u origin m09
~~~

Do not push to upstream. Do not force push or discard other lab work.
