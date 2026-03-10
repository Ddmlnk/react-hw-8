import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../filters/slice';
import { selectNameFilter } from '../filters/selectors';

export default function SearchForm() {
  const dispatch = useDispatch();
  const filterValue = useSelector(selectNameFilter);

  const handleChange = (event) => {
    dispatch(changeFilter(event.target.value));
  };
  return (
    <div className="max-w-md mx-auto mb-8 p-6 bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center gap-4">
      {' '}
      <label htmlFor="name" className="text-l font-semibold text-gray-700 ml-1">
        Find contacts by name
      </label>
      <input
        type="text"
        id="name"
        value={filterValue}
        onChange={handleChange}
        className=" ml-8 py-1 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
      />
    </div>
  );
}
