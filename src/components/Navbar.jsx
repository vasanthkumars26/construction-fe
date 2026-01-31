import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";
import { FaBars, FaTimes, FaBell } from "react-icons/fa";

const ADMIN_UID = "bolVptdnp8WMFuvlpo46v1fgNro1";
const API_BOOKINGS = "https://construction-be.onrender.com/api/bookings";
const API_ENQUIRIES = "https://construction-be.onrender.com/api/enquiries";

const Navbar = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const navigate = useNavigate();

  /* 🔐 Auth Listener */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        setIsAdmin(user.uid === ADMIN_UID);
      } else {
        setLoggedIn(false);
        setIsAdmin(false);
      }
    });
    return () => unsub();
  }, []);

  /* 🔔 Fetch Admin Notifications */
  const fetchNotifications = async () => {
    if (!isAdmin) return;
    try {
      const bookings = await fetch(API_BOOKINGS).then(res => res.json());
      const pendingBookings = bookings.filter(b => b.status === "Pending");

      const enquiries = await fetch(API_ENQUIRIES).then(res => res.json());
      const newEnquiries = enquiries.filter(e => e.status === "New");

      setNotifications([...pendingBookings, ...newEnquiries]);
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [isAdmin]);

  const logout = async () => {
    await signOut(auth);
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white text-gray-800 px-6 py-4 shadow-md">
      <div className="flex justify-between items-center">
        {/* LOGO */}
        <h1
          className="text-2xl font-bold cursor-pointer text-blue-800"
          onClick={() => navigate("/home")}
        >
          BuildPro
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/home" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About Us</Link>
          <Link to="/projects" className="hover:text-blue-600">Projects</Link>
          <Link to="/services" className="hover:text-blue-600">Services</Link>

          {isAdmin && (
            <Link to="/admin" className="hover:text-blue-600 relative flex items-center">
              Admin
              {notifications.length > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {notifications.length}
                </span>
              )}
            </Link>
          )}

          <Link to="/contact" className="hover:text-blue-600">Contact</Link>

          {/* AUTH */}
          {loggedIn ? (
            <button
              onClick={logout}
              className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/"
              className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4 text-center">
          <Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>

          {isAdmin && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="relative flex justify-center">
              Admin
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {notifications.length}
                </span>
              )}
            </Link>
          )}

          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

          {loggedIn ? (
            <button
              onClick={logout}
              className="bg-blue-600 text-white px-4 py-2 rounded-full"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 text-white px-4 py-2 rounded-full"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
