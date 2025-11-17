import { useState } from "react";
import { NavLink } from "react-router-dom"; // <- use NavLink
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home Page", path: "/" },
    { name: "Service", path: "/service" },
    { name: "About Us", path: "/about-us" },
  ];

  return (
    <div className="bg-[#856c5e] sticky top-0 left-0 right-0 z-50 shadow-md py-2">
      <nav className="flex justify-between items-center py-4 mx-6">
        {/* LOGO */}
        <img src={logo} alt="nav-logo" className="h-10" />

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex space-x-10 font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative px-3 py-2 rounded-md transition-all duration-300 ${
                  isActive ? "bg-white text-black" : "hover:bg-white hover:text-black"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              {link.name}
              {/* <span
                className={`absolute left-0 bottom-0 h-0.5 bg-black transition-all duration-300 ${
                  window.location.pathname === link.path ? "w-full" : "w-0"
                }`}
              ></span> */}
            </NavLink>
          ))}
        </div>

        {/* MOBILE HAMBURGER */}
        <button className="lg:hidden text-white" onClick={toggleMenu}>
          {!isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          ) : null}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden fixed top-0 left-0 w-full h-full bg-[#856c5e] transition-all duration-300 z-50
          ${isOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* CLOSE BUTTON */}
        <div className="flex justify-end p-5">
          <button onClick={toggleMenu} className="text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* MOBILE LINKS */}
        <div className="flex flex-col items-center space-y-6 mt-4 text-lg font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative px-4 py-3 rounded-md w-48 text-center transition-all duration-300 ${
                  isActive ? "bg-white text-black" : "hover:bg-white hover:text-black"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
