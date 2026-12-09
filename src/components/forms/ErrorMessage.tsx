export type ErrorMessageProps = { error?: string; visible?: boolean };
export default function ErrorMessage({ error, visible }: ErrorMessageProps) {
  // TODO M08.3.2: render readable prefixed AppText only when visible and error is present.
  void error; void visible;
  return null;
}
