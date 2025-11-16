import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiPlusSquare,
  FiSun,
  FiMoon,
  FiLogIn,
  FiLogOut, // <-- ADDED LOGOUT ICON
  FiMenu,
  FiX,
} from "react-icons/fi";
// --- Import your new auth functions ---
import { signOutUser, onAuthChange } from "../services/authService"; // <-- ADJUST PATH

// Define the links in one place
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Become a Donor", path: "/beDonor" },
  { name: "Find Donor", path: "/findDonor" },
  { name: "About Us", path: "/aboutUs" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkmode")) || false
  );

  // --- STATE TO HOLD CURRENT USER ---
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // --- DARK MODE EFFECT ---
  useEffect(() => {
    localStorage.setItem("darkmode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // --- AUTH STATE EFFECT ---
  useEffect(() => {
    // Listen for auth changes
    // This is the recommended way to get the current user
    const unsubscribe = onAuthChange((user) => {
      if (user) {
        // User is signed in
        setUser(user);
        // We set the UID here to ensure it's always in sync
        localStorage.setItem('uid', user.uid);
      } else {
        // User is signed out
        setUser(null);
        // Clear the UID on logout
        localStorage.removeItem('uid');
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []); // Empty dependency array so it only runs once

  // --- LOGOUT HANDLER ---
  const handleLogout = async () => {
    setIsMenuOpen(false); // Close menu if open
    try {
      await signOutUser();
      // Navigate to home to reset any protected state
      navigate('/');
      console.log("User logged out");
    } catch (error) {
      console.error("Failed to log out:", error);
    }
  };


  return (
    <header className="sticky top-0 backdrop-blur-md bg-white/80 dark:bg-gray-950/80 dark:text-darktheme-text shadow-md dark:shadow-gray-800 dark:shadow-sm w-full z-40 transition-colors duration-300">
      <nav className="max-w-[1280px] mx-auto px-[13px] py-3 flex justify-between items-center h-[65px]">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <FiPlusSquare className="text-red-600 dark:text-darktheme-accent text-4xl" />
          <div className="flex flex-col leading-tight">
            <strong className="text-2xl font-bold text-red-600 dark:text-darktheme-accent">
              LifeFlow
            </strong>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Blood Donation Network
            </span>
          </div>
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-2xl text-gray-700 dark:text-gray-200" // Changed 1xl to xl for consistency
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end
              className={({ isActive }) =>
                `
                font-medium text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-darktheme-accent pb-2
                transition-colors duration-200 border-b-2 ${isActive
                  ? "text-red-600 dark:text-darktheme-accent border-red-600 dark:border-darktheme-accent"
                  : "border-transparent"
                }
              `
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* --- MODIFIED: Right Actions --- */}
        <div className="hidden xl:flex items-center gap-4">
          <button
            className="text-2xl text-gray-600 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          {/* --- CONDITIONAL LOGIN/LOGOUT --- */}
          {user ? (
            // Show Logout button if user exists
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-gray-600 dark:bg-gray-700 text-white px-5 py-2.5 rounded-md font-semibold hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          ) : (
            // Show Login button if no user
            <button
              onClick={() => navigate("/login&signup")}
              className="flex items-center gap-2 bg-red-600 dark:bg-darktheme-accent text-white px-5 py-2.5 rounded-md font-semibold hover:bg-red-700 dark:hover:bg-red-400 transition-colors duration-200"
            >
              <FiLogIn />
              <span>Login</span>
            </button>
          )}
        </div>

        {/* --- MODIFIED: Mobile Dropdown Menu --- */}
        {isMenuOpen && (
          <div
            className="xl:hidden absolute top-[65px] left-0 right-0 bg-white dark:bg-gray-950 shadow-lg flex flex-col p-6 border-t border-gray-200 dark:border-gray-800"
          >
            {/* Links */}
            <nav className="flex flex-col gap-5 items-center">
              {/* Use the same navLinks array of objects */}
              {navLinks.map((link) => (
                // Use NavLink, not <a>
                <NavLink
                  key={link.name}
                  to={link.path}
                  end
                  // Use the same className logic as desktop
                  className={({ isActive }) =>
                    `
                    font-medium text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-darktheme-accent
                    pb-2 text-lg
                    ${isActive
                      ? "text-red-600 dark:text-darktheme-accent border-b-2 border-red-600 dark:border-darktheme-accent"
                      : "border-b-2 border-transparent"
                    }
                  `
                  }
                  // Just close the menu on click
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* --- MODIFIED: Mobile Actions --- */}
            <div className="flex flex-col gap-4 mt-6 border-t border-gray-100 dark:border-gray-700 pt-6">

              {/* --- CONDITIONAL LOGIN/LOGOUT --- */}
              {user ? (
                // Show Logout button if user exists
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 bg-gray-600 dark:bg-gray-700 text-white px-5 py-2.5 rounded-md font-semibold hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-200"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              ) : (
                // Show Login button if no user
                <button
                  onClick={() => {
                    navigate("/login&signup");
                    setIsMenuOpen(false); // Close menu on nav
                  }}
                  className="flex items-center justify-center gap-2 bg-red-600 dark:bg-darktheme-accent text-white px-5 py-2.5 rounded-md font-semibold hover:bg-red-700 dark:hover:bg-red-400 transition-colors duration-200"
                >
                  <FiLogIn />
                  <span>Login</span>
                </button>
              )}

              {/* Theme Toggle Button */}
              <button
                className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-200 p-2.5 rounded-md font-medium hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <FiSun /> : <FiMoon />}
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};