import Logo from '../ui/logo';
import Navbar from './navbar';
import UserMenu from './userMenu';

export default function Header() {
  return (
    <header className="flex flex-col items-center">
        <div className="flex w-full justify-between items-center">
            <Logo />
            <UserMenu />
        </div>
        <Navbar /> 
    </header>
  );
}