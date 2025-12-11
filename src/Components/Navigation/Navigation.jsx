import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/userSlice';
import { toggleTheme } from '../../redux/themeSlice';
import HomeIcon from '@mui/icons-material/Home';
import TagIcon from '@mui/icons-material/Tag';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import ListAltIcon from '@mui/icons-material/ListAlt';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import TwitterIcon from '@mui/icons-material/Twitter';
import SearchIcon from '@mui/icons-material/Search';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import LogoutIcon from '@mui/icons-material/Logout';
import {
  Menu,
  MenuItem,
  Avatar,
} from '@mui/material';

const Navigation = ({ onTweetClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);
  const themeMode = useSelector((state) => state.theme.mode);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);

  const navigationMenu = [
    { title: "Home", icon: <HomeIcon className="w-6 h-6" />, path: "/" },
    { title: "Explore", icon: <TagIcon className="w-6 h-6" />, path: "/explore" },
    { title: "Notifications", icon: <NotificationsNoneIcon className="w-6 h-6" />, path: "/notifications", badge: 3 },
    { title: "Messages", icon: <MailOutlineIcon className="w-6 h-6" />, path: "/messages" },
    { title: "Lists", icon: <ListAltIcon className="w-6 h-6" />, path: "/lists" },
    { title: "Communities", icon: <GroupOutlinedIcon className="w-6 h-6" />, path: "/communities" },
    { title: "Verified", icon: <VerifiedOutlinedIcon className="w-6 h-6" />, path: "/verified" },
    { title: "Profile", icon: <AccountCircleOutlinedIcon className="w-6 h-6" />, path: "/profile" },
    { title: "More", icon: <MoreHorizIcon className="w-6 h-6" />, path: "/more" }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    handleProfileMenuClose();
  };

  return (
    <div className="h-screen flex flex-col px-3 pt-3 sticky top-0">
      {/* Logo */}
      <div 
        className="p-3 hover:bg-gray-200 dark:hover:bg-gray-900 rounded-full w-fit cursor-pointer mb-4"
        onClick={() => navigate('/')}
      >
        <TwitterIcon className="w-8 h-8 text-black dark:text-white" />
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <form onSubmit={handleSearch} className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
            <SearchIcon className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search Twitter"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 dark:bg-gray-900 text-black dark:text-white rounded-full py-2 pl-10 pr-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </form>
      </div>

      {/* Navigation Menu */}
      <div className="space-y-2 flex-1">
        {navigationMenu.map((item) => (
          <div
            key={item.title}
            onClick={() => navigate(item.path)}
            className="flex items-center space-x-4 px-4 py-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-900 cursor-pointer transition-colors group"
          >
            <div className="text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white">
              {item.icon}
            </div>
            <span className="text-xl font-normal text-black dark:text-white group-hover:text-black dark:group-hover:text-white">
              {item.title}
            </span>
            {item.badge && (
              <span className="ml-auto bg-blue-500 text-white text-xs rounded-full px-2 py-1">
                {item.badge}
              </span>
            )}
          </div>
        ))}

        {/* Dark Mode Toggle */}
        <div
          onClick={() => dispatch(toggleTheme())}
          className="flex items-center space-x-4 px-4 py-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-900 cursor-pointer transition-colors"
        >
          <div className="text-gray-700 dark:text-gray-300">
            {themeMode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </div>
          <span className="text-xl font-normal text-black dark:text-white">
            {themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </span>
        </div>
      </div>

      {/* Tweet Button */}
      <button 
        onClick={onTweetClick}
        className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full py-3 font-bold text-[17px] transition-colors shadow-lg"
      >
        Tweet
      </button>

      {/* Profile Section - Bottom */}
      <div 
        className="mt-auto mb-4 p-3 hover:bg-gray-200 dark:hover:bg-gray-900 rounded-full cursor-pointer transition-colors"
        onClick={handleProfileMenuOpen}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar 
              src={user?.profilePic || "https://i.pravatar.cc/150?img=1"} 
              alt="Profile"
              className="w-10 h-10"
            />
            <div className="hidden lg:block">
              <p className="font-bold text-[15px] text-black dark:text-white">{user?.name || "User"}</p>
              <span className="text-gray-500 text-[15px]">@{user?.username || "username"}</span>
            </div>
          </div>
          <MoreHorizIcon className="text-gray-500" />
        </div>
      </div>

      {/* Profile Menu */}
      <Menu
        anchorEl={profileMenuAnchor}
        open={Boolean(profileMenuAnchor)}
        onClose={handleProfileMenuClose}
        PaperProps={{
          style: {
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            marginTop: '8px',
            minWidth: '260px',
          }
        }}
      >
        <MenuItem onClick={() => { navigate('/profile'); handleProfileMenuClose(); }}>
          <AccountCircleOutlinedIcon className="mr-2" /> Profile
        </MenuItem>
        <MenuItem onClick={handleProfileMenuClose}>
          <ListAltIcon className="mr-2" /> Lists
        </MenuItem>
        <MenuItem onClick={handleProfileMenuClose}>
          <VerifiedOutlinedIcon className="mr-2" /> Verified Orgs
        </MenuItem>
        <div className="border-t border-gray-300 dark:border-gray-800 my-1"></div>
        <MenuItem onClick={handleLogout} className="text-red-500">
          <LogoutIcon className="mr-2" /> Log out @{user?.username}
        </MenuItem>
      </Menu>
    </div>
  );
};

export default Navigation;