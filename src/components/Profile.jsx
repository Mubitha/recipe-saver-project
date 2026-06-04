import React, { useState } from "react";

function ProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="profile">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="profile"
        className="profile-icon"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="dropdown">
          <p>{user.name}</p>
          <p>{user.email}</p>
          <button onClick={onLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
