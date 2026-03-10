import { NavLink, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { selectLogging, selectName } from '../auth/selectors';
import { logOut } from '../auth/operations';
import toast from 'react-hot-toast';

export default function AuthNav() {
  const isloggedIn = useSelector(selectLogging);
  const userName = useSelector(selectName);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(logOut())
      .unwrap()
      .then(() => {
        toast.success('You have been logged out');
        navigate('/login');
      });
  };

  return (
    <div className="flex items-center gap-3">
      {isloggedIn ? (
        <>
          <p className="text-gray-500 text-s">Welcome, {userName}</p>
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-1.5 text-black hover:text-red-600 hover:bg-red-50 rounded-lg transition-all group"
            onClick={handleClick}
          >
            Log out
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login" className="text-gray-600 hover:text-blue-600">
            Log in
          </NavLink>
          <NavLink
            to="/registration"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
          >
            Registration
          </NavLink>
        </>
      )}
    </div>
  );
}
