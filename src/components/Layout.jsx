import { NavLink } from 'react-router';
import AuthNav from './AuthNav';

export default function Layout({ children }) {
  return (
    <>
      <header className="flex justify-between py-2 px-3  fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <NavLink to="/" className="hover:text-blue-600 transition">
            Home
          </NavLink>
          <NavLink to="/contacts" className="hover:text-blue-600 transition">
            Contacts
          </NavLink>
        </div>
        <AuthNav />
      </header>
      <main className=" min-h-screen bg-gray-50 px-4 pt-20">{children}</main>
      <footer></footer>
    </>
  );
}
