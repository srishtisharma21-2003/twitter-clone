import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  ChatBubbleOutline,
  Repeat,
  FavoriteBorder,
  Favorite,
  Share,
  MoreVert,
  Verified as VerifiedIcon,
  BarChart,
  BookmarkBorder,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';

const TweetCard = ({ tweet, onLike, onRetweet }) => {
  const themeMode = useSelector((state) => state.theme.mode);
  const [liked, setLiked] = useState(false);
  const [retweeted, setRetweeted] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [bookmarked, setBookmarked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    if (!liked) onLike();
  };

  const handleRetweet = () => {
    setRetweeted(!retweeted);
    if (!retweeted) onRetweet();
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <Card className={`border-b border-gray-300 dark:border-gray-800 rounded-none bg-transparent hover:bg-gray-100 dark:hover:bg-gray-900/30 transition-colors cursor-pointer ${themeMode === 'dark' ? 'text-white' : 'text-black'}`}>
      <CardContent className="p-4 hover:bg-opacity-50">
        <div className="flex space-x-3">
          <Avatar 
            src={`https://i.pravatar.cc/150?img=${tweet.id}`} 
            className="w-12 h-12 hover:opacity-90 cursor-pointer"
          />
          
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center flex-wrap gap-1">
                <Typography variant="subtitle2" className="font-bold hover:underline cursor-pointer truncate">
                  {tweet.user}
                </Typography>
                {tweet.verified && (
                  <VerifiedIcon className="w-5 h-5 text-blue-500 flex-shrink-0" />
                )}
                <Typography variant="body2" className="text-gray-600 dark:text-gray-400 truncate">
                  @{tweet.handle}
                </Typography>
                <span className="text-gray-600 dark:text-gray-400">·</span>
                <Typography variant="body2" className="text-gray-600 dark:text-gray-400">
                  {tweet.time}
                </Typography>
              </div>
              
              <IconButton 
                size="small" 
                className="text-gray-600 dark:text-gray-400 hover:bg-blue-500/10 hover:text-blue-500"
                onClick={handleMenuClick}
              >
                <MoreVert />
              </IconButton>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                  style: {
                    backgroundColor: themeMode === 'dark' ? '#000' : '#fff',
                    color: themeMode === 'dark' ? '#fff' : '#000',
                    border: themeMode === 'dark' ? '1px solid #333' : '1px solid #e1e8ed',
                    borderRadius: '12px',
                  }
                }}
              >
                <MenuItem onClick={handleMenuClose}>Not interested in this</MenuItem>
                <MenuItem onClick={handleMenuClose}>Mute @{tweet.handle}</MenuItem>
                <MenuItem onClick={handleMenuClose}>Block @{tweet.handle}</MenuItem>
                <MenuItem onClick={handleMenuClose} className="text-red-500">Report Tweet</MenuItem>
              </Menu>
            </div>
            
            {/* Content */}
            <Typography variant="body1" className="mt-2 mb-3 whitespace-pre-wrap break-words">
              {tweet.content}
            </Typography>
            
            {/* Image */}
            {tweet.image && (
              <div className="mb-4 rounded-xl overflow-hidden border border-gray-300 dark:border-gray-700">
                <img 
                  src={tweet.image} 
                  alt="Tweet content" 
                  className="w-full max-h-96 object-cover hover:opacity-95 transition-opacity"
                />
              </div>
            )}
            
            {/* Actions */}
            <div className="flex justify-between max-w-md mt-3">
              <IconButton 
                size="small" 
                className="text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-blue-500/10 group rounded-full"
              >
                <ChatBubbleOutline className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-blue-500">
                  {formatNumber(tweet.replies)}
                </span>
              </IconButton>
              
              <IconButton 
                size="small" 
                className={`text-gray-600 dark:text-gray-400 hover:text-green-500 hover:bg-green-500/10 group rounded-full ${retweeted ? 'text-green-500' : ''}`}
                onClick={handleRetweet}
              >
                <Repeat className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-green-500">
                  {formatNumber(tweet.retweets)}
                </span>
              </IconButton>
              
              <IconButton 
                size="small" 
                className={`text-gray-600 dark:text-gray-400 hover:text-pink-500 hover:bg-pink-500/10 group rounded-full ${liked ? 'text-pink-500' : ''}`}
                onClick={handleLike}
              >
                {liked ? <Favorite className="w-5 h-5" /> : <FavoriteBorder className="w-5 h-5" />}
                <span className="ml-2 text-sm group-hover:text-pink-500">
                  {formatNumber(tweet.likes + (liked ? 1 : 0))}
                </span>
              </IconButton>
              
              <IconButton 
                size="small" 
                className="text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-blue-500/10 group rounded-full"
              >
                <BarChart className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-blue-500">
                  {formatNumber(tweet.views)}
                </span>
              </IconButton>
              
              <div className="flex space-x-1">
                <IconButton 
                  size="small" 
                  className={`text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-blue-500/10 rounded-full ${bookmarked ? 'text-blue-500' : ''}`}
                  onClick={() => setBookmarked(!bookmarked)}
                >
                  <BookmarkBorder className="w-5 h-5" />
                </IconButton>
                <IconButton 
                  size="small" 
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-blue-500/10 rounded-full"
                >
                  <Share className="w-5 h-5" />
                </IconButton>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TweetCard;