import { Formik, type FormikConfig } from 'formik';
export type AppFormProps<Values extends object> = Pick<FormikConfig<Values>, 'initialValues' | 'onSubmit' | 'validationSchema' | 'children'>;
export default function AppForm<Values extends object>({ children, ...config }: AppFormProps<Values>) {
  // A render function accepts multiple fields without Formik's single-child restriction.
  return <Formik<Values> {...config}>
    {context => typeof children === 'function' ? children(context) : <>{children}</>}
  </Formik>;
}
