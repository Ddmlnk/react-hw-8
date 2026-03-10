import { useSelector } from 'react-redux';
import { selectLogging } from '../auth/selectors';
import { Navigate } from 'react-router';

export default function PrivateRoute({ component, redirectTo }) {
  const isLoggedIn = useSelector(selectLogging);

  return isLoggedIn ? component : <Navigate to={redirectTo} />;
}
