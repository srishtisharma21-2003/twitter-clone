import React, { useState } from 'react';
import SubscriptionModel from '../SubscriptionModel/SubscriptionModel';
import SearchIcon from '@mui/icons-material/Search';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import YouTubeIcon from '@mui/icons-material/YouTube';

const RightPart = () => {
  const [openSubscription, setOpenSubscription] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const trending = [
    { 
      category: 'FIBA Women\'s World Cup - LIVE', 
      title: 'Philippines vs Switzerland', 
      tweets: '45.5K Tweets' 
    },
    { 
      category: 'Entertainment · Trending', 
      title: '#Trembling', 
      tweets: '34.5K Tweets' 
    },
    { 
      category: 'Entertainment · Trending', 
      title: '#MovieNight', 
      tweets: '28.2K Tweets' 
    },
    { 
      category: 'Technology · Trending', 
      title: '#AIRevolution', 
      tweets: '56.7K Tweets' 
    },
    { 
      category: 'Sports · Trending', 
      title: '#ChampionsLeague', 
      tweets: '42.3K Tweets' 
    },
  ];

  const handleLinkClick = (e, page) => {
    e.preventDefault();
    console.log(`Navigate to ${page}`);
  };

  return (
    <div className="p-5 space-y-5 overflow-y-auto h-full">
      {/* Search Bar */}
      <div className="sticky top-0 z-10 bg-white dark:bg-black pt-2">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search Twitter"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 dark:bg-gray-900 text-black dark:text-white rounded-full py-3 pl-10 pr-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Get Verified Card - Fixed spacing */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
        <div className="mb-3">
          <h2 className="text-xl font-bold text-black dark:text-white">Subscribe to unlock new Features</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Blue subscribers with a verified phone number will get a blue checkmark once approved.
          </p>
        </div>
        <button
          onClick={() => setOpenSubscription(true)}
          className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-3 rounded-full transition-colors hover:bg-gray-800 dark:hover:bg-gray-200 shadow-md"
        >
          GET VERIFIED
        </button>
      </div>

      {/* Trending Now */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-300 dark:border-gray-800">
          <h2 className="text-xl font-bold text-black dark:text-white">What's happening</h2>
        </div>
        {trending.map((item, index) => (
          <div 
            key={index} 
            className="p-4 hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer transition-colors border-b border-gray-300 dark:border-gray-800 last:border-b-0"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{item.category}</p>
                <p className="font-bold mt-1 truncate text-black dark:text-white">{item.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.tweets}</p>
              </div>
              <button className="text-gray-500 hover:text-black dark:hover:text-white p-1">
                <MoreHorizIcon />
              </button>
            </div>
          </div>
        ))}
        <div className="p-4">
          <button className="text-blue-500 hover:text-blue-400 w-full text-left text-sm font-medium">
            Show more
          </button>
        </div>
      </div>

      {/* Video Course */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">4:40:00/00 · 16.0000 year</span>
          <button className="text-gray-500 hover:text-black dark:hover:text-white">
            <MoreHorizIcon />
          </button>
        </div>
        <h3 className="font-bold text-lg mb-3 leading-tight text-black dark:text-white">
          Building A Production Level Twitter Full Stack Clone With React, Spring boot, Formik, Tailwind, MUI
        </h3>
        <div className="flex items-center space-x-3 mt-4">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
            <YouTubeIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-bold text-sm text-black dark:text-white">YouTube</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">1.2M views · Last week</p>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="text-xs text-gray-500 dark:text-gray-400 space-y-2 px-4">
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={(e) => handleLinkClick(e, 'terms')}
            className="hover:underline hover:text-gray-700 dark:hover:text-gray-300 bg-transparent border-none p-0 cursor-pointer"
          >
            Terms of Service
          </button>
          <button 
            onClick={(e) => handleLinkClick(e, 'privacy')}
            className="hover:underline hover:text-gray-700 dark:hover:text-gray-300 bg-transparent border-none p-0 cursor-pointer"
          >
            Privacy Policy
          </button>
          <button 
            onClick={(e) => handleLinkClick(e, 'cookies')}
            className="hover:underline hover:text-gray-700 dark:hover:text-gray-300 bg-transparent border-none p-0 cursor-pointer"
          >
            Cookie Policy
          </button>
          <button 
            onClick={(e) => handleLinkClick(e, 'accessibility')}
            className="hover:underline hover:text-gray-700 dark:hover:text-gray-300 bg-transparent border-none p-0 cursor-pointer"
          >
            Accessibility
          </button>
        </div>
        <div>© 2024 Twitter Clone</div>
      </div>

      {/* Subscription Modal */}
      <SubscriptionModel 
        open={openSubscription} 
        handleClose={() => setOpenSubscription(false)} 
      />
    </div>
  );
};

export default RightPart;