// Navigation.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Typography } from '@mui/material';

const Navigation = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/explore">Explore</Link>
      <Link to="/notifications">Notifications</Link>
      <Link to="/messages">Messages</Link>
      <Link to="/lists">Lists</Link>
      <Link to="/community">Community</Link>
      <Link to="/verified">Verified</Link>
      <Link to="/profile">Profile</Link>
      <button onClick={handleOpen}>Tweet</button>
      <Menu open={open} onClose={handleClose}>
        <MenuItem>
          <Link to="/create-tweet">Create Tweet</Link>
        </MenuItem>
        <MenuItem>
          <Link to="/profile">Profile</Link>
        </MenuItem>
      </Menu>
    </nav>
  );
};

export default Navigation;