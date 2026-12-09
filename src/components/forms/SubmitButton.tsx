import AppButton from '../AppButton';
export default function SubmitButton({ label }: { label: string }) {
  // TODO M08.3.5: obtain handleSubmit/isSubmitting through context; adapt native onPress and block repeats.
  return <AppButton label={label} onPress={() => {}} />;
}
