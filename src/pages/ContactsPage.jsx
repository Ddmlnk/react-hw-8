import { useDispatch } from 'react-redux';
import { fetchContacts } from '../contacts/operations';
import { useEffect } from 'react';
import ContactForm from '../components/ContactForm';
import ContactsList from '../components/ContactsList';
import SearchForm from '../components/SearchForm';

export default function ContactsPage() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);
  return (
    <div className="w-295 mx-auto">
      <ContactForm />
      <SearchForm />
      <ContactsList />
    </div>
  );
}
