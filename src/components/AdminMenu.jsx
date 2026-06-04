import React, { useState, useRef, useEffect } from "react";
import { MoreVertical } from "lucide-react"; // Three-dot icon from lucide-react
import { useNavigate } from "react-router-dom";

const AdminMenu = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Three-dot icon */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full hover:bg-gray-200 transition"
        title="Admin Menu"
      >
        <MoreVertical className="w-5 h-5 text-gray-700" />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20">
          <ul className="text-sm text-gray-700">
            <li
              onClick={() => handleNavigation("/admin/users")}
              className="px-4 py-2 hover:bg-purple-100 cursor-pointer rounded-t-xl"
            >
              👥 Users List
            </li>
            <li
              onClick={() => handleNavigation("/admin/logins")}
              className="px-4 py-2 hover:bg-purple-100 cursor-pointer"
            >
              🧾 Login Users List
            </li>
            <li
              onClick={() => handleNavigation("/admin/contacts")}
              className="px-4 py-2 hover:bg-purple-100 cursor-pointer rounded-b-xl"
            >
              📩 Contact Messages
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdminMenu;
