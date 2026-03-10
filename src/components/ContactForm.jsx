import { Field, Form, Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { addContact } from '../contacts/operations';
import toast from 'react-hot-toast';

export default function ContactForm() {
  const dispatch = useDispatch();
  const handleSubmit = (values, action) => {
    dispatch(
      addContact({
        name: values.name,
        number: values.number,
      }),
    )
      .unwrap()
      .then(() => {
        toast.success('Contact added successfully! 🎉');
        action.resetForm();
      })
      .catch(() => {
        toast.error('Try again!');
      });
  };

  return (
    <div className="flex mx-auto w-200 mb-8 justify-center bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
      {' '}
      <Formik initialValues={{ name: '', number: '' }} onSubmit={handleSubmit}>
        <Form className="flex gap-2 items-center">
          <label
            htmlFor="name"
            className="text-l font-semibold text-gray-700 ml-1"
          >
            Name
          </label>
          <Field
            type="text"
            name="name"
            id="name"
            className=" py-1 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          ></Field>
          <label
            htmlFor="text"
            className="text-l font-semibold text-gray-700 ml-1"
          >
            Number
          </label>
          <Field
            type="text"
            name="number"
            id="number"
            className=" py-1 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          ></Field>
          <button
            type="submit"
            className=" w-40 py-1  bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all"
          >
            Add new contact
          </button>
        </Form>
      </Formik>
    </div>
  );
}
