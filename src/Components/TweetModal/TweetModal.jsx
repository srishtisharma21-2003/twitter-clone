import React, { useState } from 'react';
import { Dialog, IconButton, Avatar } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import GifBoxIcon from '@mui/icons-material/GifBox';
import PollIcon from '@mui/icons-material/Poll';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const TweetModal = ({ open, onClose, onTweet }) => {
  const [tweetText, setTweetText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [audience, setAudience] = useState('everyone');

  const handleTweet = () => {
    if (tweetText.trim() && onTweet) {
      onTweet();
      setTweetText('');
      setSelectedImage(null);
      onClose();
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        style: {
          backgroundColor: '#000',
          color: '#fff',
          borderRadius: '16px',
          margin: '16px',
        }
      }}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <IconButton 
            onClick={onClose} 
            className="text-white hover:bg-gray-800"
            size="small"
          >
            <CloseIcon />
          </IconButton>
          <button
            onClick={handleTweet}
            disabled={!tweetText.trim()}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Tweet
          </button>
        </div>

        {/* Tweet Form */}
        <div className="flex space-x-3">
          <Avatar 
            src="https://i.pravatar.cc/150?img=1" 
            className="w-12 h-12"
          />
          
          <div className="flex-1">
            {/* Audience Selector */}
            <button 
              className="flex items-center space-x-1 text-blue-500 text-sm font-bold px-2 py-1 rounded-full hover:bg-blue-500/10 mb-2"
              onClick={() => setAudience(audience === 'everyone' ? 'followers' : 'everyone')}
            >
              <PublicIcon className="w-3 h-3" />
              <span>{audience === 'everyone' ? 'Everyone' : 'Followers'}</span>
              <ArrowDropDownIcon className="w-4 h-4" />
            </button>
            
            {/* Tweet Textarea */}
            <textarea
              placeholder="What is happening?!"
              className="w-full bg-transparent border-none outline-none text-xl resize-none min-h-[120px] placeholder-gray-500 text-white"
              value={tweetText}
              onChange={(e) => setTweetText(e.target.value)}
              rows="4"
              maxLength={280}
              autoFocus
            />
            
            {/* Image Preview */}
            {selectedImage && (
              <div className="mt-3 relative">
                <img 
                  src={selectedImage} 
                  alt="Preview" 
                  className="w-full max-h-60 object-cover rounded-xl"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 bg-black/70 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/90"
                >
                  ✕
                </button>
              </div>
            )}
            
            {/* Add to your Tweet */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-800">
              <div className="flex space-x-2">
                <label className="cursor-pointer">
                  <IconButton component="span" className="text-blue-500 hover:bg-blue-500/10">
                    <ImageIcon />
                  </IconButton>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageSelect}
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
              
              {/* Character Counter & Tweet Button */}
              <div className="flex items-center space-x-3">
                <div className={`text-sm ${tweetText.length >= 260 ? 'text-red-500' : 'text-gray-500'}`}>
                  {280 - tweetText.length}
                </div>
                <div className="w-px h-6 bg-gray-700"></div>
                <button
                  onClick={handleTweet}
                  disabled={!tweetText.trim()}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Tweet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default TweetModal;