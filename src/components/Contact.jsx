import { useDispatch } from 'react-redux';
import { deleteContact } from '../contacts/operations';
import { FaUser } from 'react-icons/fa';
import { FaPhoneAlt } from 'react-icons/fa';

export default function Contact({ item }) {
  const dispatch = useDispatch();
  const handleClick = () => {
    dispatch(deleteContact(item.id));
  };

  return (
    <div className="flex items-center justify-between w-70 border border-gray-300 p-2 rounded-2xl">
      <div className="">
        <p className="flex items-center gap-2 text-gray-800">
          <FaUser className="text-blue-500" />
          <span>{item.name}</span>
        </p>
        <p className="flex items-center gap-2 text-gray-800">
          <FaPhoneAlt className="text-blue-500" />
          <span>{item.number}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={handleClick}
        className="flex items-center gap-2 px-3 py-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all group"
      >
        <span className="text-sm font-medium">delete</span>
      </button>
    </div>
  );
}
