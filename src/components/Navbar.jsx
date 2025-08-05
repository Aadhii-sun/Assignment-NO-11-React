// src/components/Navbar.jsx
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">My React App</h1>
        <ul className="flex space-x-6">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/user" 
              className={({ isActive }) => 
                isActive ? 'font-bold underline' : 'hover:underline'
              }
            >
              User
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;