import { useSelector } from 'react-redux';
import { selectLogging } from '../auth/selectors';
import { Navigate } from 'react-router';

export default function RestrictedRoute({ component, redirectTo }) {
  const isLoggined = useSelector(selectLogging);
  return isLoggined ? <Navigate to={redirectTo} /> : component;
}
