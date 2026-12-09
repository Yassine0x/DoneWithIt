import { useFormikContext } from 'formik';
import AppButton from '../../../components/AppButton';
export default function SubmitButton({ label }: { label: string }) {
  const { handleSubmit, isSubmitting } = useFormikContext<Record<string, string>>();
  return <AppButton label={isSubmitting ? 'Submitting...' : label} disabled={isSubmitting} onPress={() => handleSubmit()} />;
}
