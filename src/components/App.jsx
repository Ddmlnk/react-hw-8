import { Route, Routes } from 'react-router';
import HomePage from '../pages/HomePage';
import Layout from './Layout';
import ContactsPage from '../pages/ContactsPage';
import { LoginPage } from '../pages/LoginPage';
import RegistrationPage from '../pages/RegistrationPage';
import RestrictedRoute from './RestrictedRoute';
import PrivateRoute from './PrivateRoute';
import { Toaster } from 'react-hot-toast';
export default function App() {
  return (
    <>
      <Toaster position="top-center" toastOptions={{ duration: 2000 }} />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/contacts"
            element={
              <PrivateRoute component={<ContactsPage />} redirectTo="/login" />
            }
          />
          <Route
            path="/login"
            element={
              <RestrictedRoute
                component={<LoginPage />}
                redirectTo="/contacts"
              />
            }
          />
          <Route
            path="/registration"
            element={
              <RestrictedRoute
                component={<RegistrationPage />}
                redirectTo="/"
              />
            }
          />

          <Route
            path="*"
            element={
              <>
                <h1> Page not found!!!</h1>
              </>
            }
          />
        </Routes>
      </Layout>
    </>
  );
}
