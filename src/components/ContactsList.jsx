import { useSelector } from 'react-redux';
import Contact from './Contact';
import { selectVisibleContacts } from '../filters/selectors';

export default function ContactsList() {
  const contacts = useSelector(selectVisibleContacts);

  return (
    <ul className="list-none flex flex-wrap gap-4 mx-auto">
      {contacts.map((item) => (
        <li key={item.id}>
          <Contact item={item} />
        </li>
      ))}
    </ul>
  );
}
