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

const TweetCard = ({ tweet, onLike, onRetweet }) => {
  const [liked, setLiked] = useState(false);
  const [retweeted, setRetweeted] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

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
    <Card className="border-b border-gray-800 rounded-none bg-transparent text-white hover:bg-gray-900/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex space-x-3">
          <Avatar 
            src={`https://i.pravatar.cc/150?img=${tweet.id}`} 
            className="w-12 h-12 cursor-pointer"
          />
          
          <div className="flex-1">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Typography variant="subtitle2" className="font-bold hover:underline cursor-pointer">
                  {tweet.user}
                </Typography>
                {tweet.verified && (
                  <VerifiedIcon className="w-5 h-5 text-blue-500" />
                )}
                <Typography variant="body2" className="text-gray-500">
                  {tweet.handle} · {tweet.time}
                </Typography>
              </div>
              
              <IconButton 
                size="small" 
                className="text-gray-500"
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
                    backgroundColor: '#000',
                    color: '#fff',
                    border: '1px solid #333',
                  }
                }}
              >
                <MenuItem onClick={handleMenuClose}>Not interested in this</MenuItem>
                <MenuItem onClick={handleMenuClose}>Mute @{tweet.handle}</MenuItem>
                <MenuItem onClick={handleMenuClose}>Block @{tweet.handle}</MenuItem>
                <MenuItem onClick={handleMenuClose}>Report Tweet</MenuItem>
              </Menu>
            </div>
            
            {/* Content */}
            <Typography variant="body1" className="mt-2 mb-3">
              {tweet.content}
            </Typography>
            
            {/* Image */}
            {tweet.image && (
              <div className="mb-4 rounded-xl overflow-hidden border border-gray-800">
                <img 
                  src={tweet.image} 
                  alt="Tweet content" 
                  className="w-full max-h-96 object-cover"
                />
              </div>
            )}
            
            {/* Actions */}
            <div className="flex justify-between max-w-md">
              <IconButton size="small" className="text-gray-500 hover:text-blue-500 group">
                <ChatBubbleOutline className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-blue-500">
                  {formatNumber(tweet.replies)}
                </span>
              </IconButton>
              
              <IconButton 
                size="small" 
                className={`text-gray-500 hover:text-green-500 group ${retweeted ? 'text-green-500' : ''}`}
                onClick={handleRetweet}
              >
                <Repeat className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-green-500">
                  {formatNumber(tweet.retweets)}
                </span>
              </IconButton>
              
              <IconButton 
                size="small" 
                className={`text-gray-500 hover:text-pink-500 group ${liked ? 'text-pink-500' : ''}`}
                onClick={handleLike}
              >
                {liked ? <Favorite className="w-5 h-5" /> : <FavoriteBorder className="w-5 h-5" />}
                <span className="ml-2 text-sm group-hover:text-pink-500">
                  {formatNumber(tweet.likes + (liked ? 1 : 0))}
                </span>
              </IconButton>
              
              <IconButton size="small" className="text-gray-500 hover:text-blue-500 group">
                <BarChart className="w-5 h-5" />
                <span className="ml-2 text-sm group-hover:text-blue-500">
                  {formatNumber(tweet.views || Math.floor(tweet.likes * 3))}
                </span>
              </IconButton>
              
              <div className="flex space-x-2">
                <IconButton size="small" className="text-gray-500 hover:text-blue-500">
                  <BookmarkBorder className="w-5 h-5" />
                </IconButton>
                <IconButton size="small" className="text-gray-500 hover:text-blue-500">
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