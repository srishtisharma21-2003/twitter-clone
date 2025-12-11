import React, { useState } from 'react';
import { Avatar, IconButton, Tabs, Tab } from '@mui/material';
import TweetCard from './TweetCard';
import TweetModal from '../TweetModal/TweetModal';
import ImageIcon from '@mui/icons-material/Image';
import GifBoxIcon from '@mui/icons-material/GifBox';
import PollIcon from '@mui/icons-material/Poll';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useSelector } from 'react-redux';

const HomeSection = ({ tweetModalOpen, setTweetModalOpen }) => {
  const user = useSelector((state) => state.user.user);
  const [tweets, setTweets] = useState([
    {
      id: 1,
      user: 'Code With Zosh',
      handle: '@codewithzosh',
      time: '2h',
      content: 'Twitter Clone - full stack project with spring boot and react',
      likes: 245,
      retweets: 45,
      replies: 12,
      views: 175,
      verified: true,
      image: null,
    },
    {
      id: 2,
      user: 'Tech News',
      handle: '@technews',
      time: '4h',
      content: 'Breaking: New framework released today! #webdev #react',
      likes: 890,
      retweets: 210,
      replies: 89,
      views: 2700,
      verified: true,
      image: null,
    },
    {
      id: 3,
      user: 'Sarah Wilson',
      handle: '@sarahw',
      time: '6h',
      content: 'Beautiful sunset at the beach today 🌅',
      likes: 156,
      retweets: 23,
      replies: 8,
      views: 450,
      verified: false,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
    },
  ]);

  const [newTweet, setNewTweet] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const handlePostTweet = () => {
    if (newTweet.trim()) {
      const newTweetObj = {
        id: tweets.length + 1,
        user: user?.name || 'You',
        handle: `@${user?.username || 'you'}`,
        time: 'now',
        content: newTweet,
        likes: 0,
        retweets: 0,
        replies: 0,
        views: 0,
        verified: true,
        image: selectedImage,
      };
      setTweets([newTweetObj, ...tweets]);
      setNewTweet('');
      setSelectedImage(null);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLike = (id) => {
    setTweets(tweets.map(tweet => 
      tweet.id === id ? { ...tweet, likes: tweet.likes + 1 } : tweet
    ));
  };

  const handleRetweet = (id) => {
    setTweets(tweets.map(tweet => 
      tweet.id === id ? { ...tweet, retweets: tweet.retweets + 1 } : tweet
    ));
  };

  return (
    <div className="min-h-screen border-x border-gray-300 dark:border-gray-800">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 dark:bg-black/95 backdrop-blur-sm z-10 border-b border-gray-300 dark:border-gray-800">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-black dark:text-white">Home</h1>
        </div>
        <Tabs 
          value={activeTab} 
          onChange={(e, v) => setActiveTab(v)}
          className="border-b border-gray-300 dark:border-gray-800"
          TabIndicatorProps={{
            style: {
              backgroundColor: '#1d9bf0',
              height: '4px',
              borderRadius: '4px 4px 0 0',
            }
          }}
        >
          <Tab 
            label="For you" 
            className="text-black dark:text-white flex-1 font-bold text-sm"
            style={{ textTransform: 'none', fontSize: '15px' }}
          />
          <Tab 
            label="Following" 
            className="text-black dark:text-white flex-1 font-bold text-sm"
            style={{ textTransform: 'none', fontSize: '15px' }}
          />
        </Tabs>
      </div>

      {/* Create Tweet */}
      <div className="p-4 border-b border-gray-300 dark:border-gray-800">
        <div className="flex space-x-3">
          <Avatar 
            src={user?.profilePic || "https://i.pravatar.cc/150?img=1"} 
            className="w-12 h-12"
          />
          <div className="flex-1">
            {/* Audience Selector */}
            <button className="flex items-center space-x-1 text-blue-500 text-sm font-bold px-2 py-1 rounded-full hover:bg-blue-500/10 mb-2">
              <PublicIcon className="w-4 h-4" />
              <span>Everyone</span>
              <ArrowDropDownIcon className="w-4 h-4" />
            </button>
            
            <textarea
              placeholder="What is happening?!"
              className="w-full bg-transparent text-xl placeholder-gray-500 resize-none focus:outline-none min-h-[100px] text-black dark:text-white"
              value={newTweet}
              onChange={(e) => setNewTweet(e.target.value)}
              rows="3"
            />
            
            {selectedImage && (
              <div className="mt-2 relative">
                <img 
                  src={selectedImage} 
                  alt="Preview" 
                  className="w-full max-h-60 object-cover rounded-xl border border-gray-300 dark:border-gray-700"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 bg-black/70 dark:bg-white/70 text-white dark:text-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/90 dark:hover:bg-white/90"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-300 dark:border-gray-800">
              <div className="flex space-x-1">
                <label className="cursor-pointer">
                  <IconButton component="span" className="text-blue-500 hover:bg-blue-500/10">
                    <ImageIcon />
                  </IconButton>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
                
                <IconButton className="text-green-500 hover:bg-green-500/10">
                  <GifBoxIcon />
                </IconButton>
                
                <IconButton className="text-blue-500 hover:bg-blue-500/10">
                  <PollIcon />
                </IconButton>
                
                <IconButton className="text-yellow-500 hover:bg-yellow-500/10">
                  <EmojiEmotionsIcon />
                </IconButton>
                
                <IconButton className="text-pink-500 hover:bg-pink-500/10">
                  <CalendarTodayIcon />
                </IconButton>
                
                <IconButton className="text-blue-500 hover:bg-blue-500/10">
                  <LocationOnIcon />
                </IconButton>
              </div>

              <div className="flex items-center space-x-3">
                <div className={`text-sm ${newTweet.length >= 260 ? 'text-red-500' : 'text-gray-500'}`}>
                  {280 - newTweet.length}
                </div>
                <div className="w-px h-6 bg-gray-300 dark:bg-gray-700"></div>
                <button
                  onClick={handlePostTweet}
                  disabled={!newTweet.trim()}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tweets Feed */}
      <div>
        {tweets.map((tweet) => (
          <TweetCard 
            key={tweet.id} 
            tweet={tweet}
            onLike={() => handleLike(tweet.id)}
            onRetweet={() => handleRetweet(tweet.id)}
          />
        ))}
      </div>

      {/* Tweet Modal */}
      <TweetModal 
        open={tweetModalOpen} 
        onClose={() => setTweetModalOpen(false)}
        onTweet={handlePostTweet}
      />
    </div>
  );
};

export default HomeSection;