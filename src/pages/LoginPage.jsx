import { Field, Formik, Form } from 'formik';
import { useDispatch } from 'react-redux';
import { login } from '../auth/operations';
import toast from 'react-hot-toast';

export function LoginPage() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(login(values))
      .unwrap()
      .then(() => {
        toast.success('Welcome back!');
        actions.resetForm();
      })
      .catch(() => {
        toast.error('Invalid email or password');
      });
  };
  return (
    <div className="flex items-center justify-center">
      <div className="max-w-md my-auto block bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Log in
        </h2>
        <Formik
          onSubmit={handleSubmit}
          initialValues={{ email: '', password: '' }}
        >
          <Form className="flex flex-col gap-5">
            <label
              htmlFor="email"
              className="text-l font-semibold text-gray-700 ml-1"
            >
              Email:
            </label>
            <Field
              type="email"
              name="email"
              id="email"
              className="px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            ></Field>
            <label
              htmlFor="password"
              className="text-l font-semibold text-gray-700 ml-1"
            >
              Password:
            </label>
            <Field
              type="password"
              name="password"
              id="password"
              className="px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            ></Field>
            <button
              type="submit"
              className="mt-4 w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all"
            >
              Log In
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
