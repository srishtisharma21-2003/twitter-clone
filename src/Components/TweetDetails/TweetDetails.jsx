import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Typography, IconButton, Avatar, Divider, Button } from '@mui/material';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import RepeatIcon from '@mui/icons-material/Repeat';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import BarChartIcon from '@mui/icons-material/BarChart';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import VerifiedIcon from '@mui/icons-material/Verified';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

const TweetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [retweeted, setRetweeted] = useState(false);

  const tweet = {
    id: id,
    username: "Code With Zosh",
    handle: "@codewithzosh",
    time: "2h",
    verified: true,
    content: "Just launched my new Twitter clone project! 🚀 Built with React, Spring Boot, and lots of ❤️. This project includes authentication, dark mode, real-time tweets, and much more. Check out the code on GitHub!",
    likes: 245,
    retweets: 89,
    repliesCount: 32, // Fixed: Changed from 'replies' to 'repliesCount'
    views: 12500,
    image: "https://cdn.pixabay.com/photo/2021/08/04/13/06/software-development-6521720_1280.jpg",
    repliesArray: [  // Fixed: Changed from 'replies' to 'repliesArray'
      {
        id: 1,
        username: "Jane Doe",
        handle: "@janedoe",
        time: "1h",
        content: "Amazing project! The UI looks exactly like Twitter 👏",
        likes: 24
      },
      {
        id: 2,
        username: "John Smith",
        handle: "@johnsmith",
        time: "45m",
        content: "Great work! How did you handle the real-time updates?",
        likes: 18
      }
    ]
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleRetweet = () => {
    setRetweeted(!retweeted);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/95 backdrop-blur-md border-b border-[#2f3336]">
        <div className="flex items-center px-4 py-3">
          <IconButton 
            onClick={handleBack} 
            className="text-white hover:bg-[#181818] mr-4"
          >
            <KeyboardBackspaceIcon />
          </IconButton>
          <Typography variant="h6" className="font-bold">
            Tweet
          </Typography>
        </div>
      </div>

      {/* Main Tweet */}
      <div className="border-b border-[#2f3336] p-4">
        {/* User Info */}
        <div className="flex items-center justify-between mb-3">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate(`/profile/${tweet.handle.replace('@', '')}`)}
          >
            <Avatar 
              src="https://cdn.pixabay.com/photo/2023/10/24/01/42/art-8337653_1280.png"
              sx={{ width: 48, height: 48 }}
            />
            <div>
              <div className="flex items-center space-x-1">
                <Typography variant="subtitle1" className="font-bold hover:underline">
                  {tweet.username}
                </Typography>
                {tweet.verified && <VerifiedIcon className="text-[#1d9bf0] w-5 h-5" />}
              </div>
              <Typography variant="body2" className="text-gray-500">
                {tweet.handle}
              </Typography>
            </div>
          </div>
          <IconButton className="text-gray-500">
            <MoreHorizIcon />
          </IconButton>
        </div>

        {/* Tweet Content */}
        <Typography variant="body1" className="text-[15px] leading-relaxed mb-4">
          {tweet.content}
        </Typography>

        {/* Tweet Image */}
        {tweet.image && (
          <div className="rounded-2xl overflow-hidden border border-[#2f3336] mb-4">
            <img 
              src={tweet.image} 
              alt="Tweet content" 
              className="w-full max-h-[510px] object-cover"
            />
          </div>
        )}

        {/* Tweet Time */}
        <Typography variant="body2" className="text-gray-500 mb-4">
          {tweet.time} · {new Date().toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </Typography>

        {/* Stats */}
        <Divider className="border-[#2f3336] my-3" />
        <div className="flex space-x-4 mb-4">
          <div className="hover:underline cursor-pointer">
            <Typography variant="body1" className="font-bold">
              {tweet.retweets}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Retweets
            </Typography>
          </div>
          <div className="hover:underline cursor-pointer">
            <Typography variant="body1" className="font-bold">
              {tweet.likes}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Likes
            </Typography>
          </div>
          <div className="hover:underline cursor-pointer">
            <Typography variant="body1" className="font-bold">
              {tweet.views.toLocaleString()}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              Views
            </Typography>
          </div>
        </div>

        {/* Actions */}
        <Divider className="border-[#2f3336] my-3" />
        <div className="flex justify-around py-2">
          <IconButton className="text-gray-500 hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10">
            <ChatBubbleOutlineIcon />
          </IconButton>
          <IconButton 
            className={`${retweeted ? 'text-[#00ba7c]' : 'text-gray-500'} hover:text-[#00ba7c] hover:bg-[#00ba7c]/10`}
            onClick={handleRetweet}
          >
            <RepeatIcon />
          </IconButton>
          <IconButton 
            className={`${liked ? 'text-[#f91880]' : 'text-gray-500'} hover:text-[#f91880] hover:bg-[#f91880]/10`}
            onClick={handleLike}
          >
            {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton className="text-gray-500 hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10">
            <BarChartIcon />
          </IconButton>
          <IconButton className="text-gray-500 hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10">
            <FileUploadIcon />
          </IconButton>
        </div>
      </div>

      {/* Replies Section */}
      <div className="p-4">
        <Typography variant="h6" className="font-bold mb-4">
          {tweet.repliesArray.length} {tweet.repliesArray.length === 1 ? 'Reply' : 'Replies'}
        </Typography>
        
        {tweet.repliesArray.map((reply) => (
          <div key={reply.id} className="border-b border-[#2f3336] py-4">
            <div className="flex items-start space-x-3">
              <Avatar 
                src={`https://i.pravatar.cc/150?img=${reply.id}`}
                sx={{ width: 40, height: 40 }}
              />
              <div className="flex-1">
                <div className="flex items-center space-x-1 mb-1">
                  <Typography variant="subtitle2" className="font-bold">
                    {reply.username}
                  </Typography>
                  <Typography variant="body2" className="text-gray-500">
                    {reply.handle} · {reply.time}
                  </Typography>
                </div>
                <Typography variant="body2" className="mb-2">
                  {reply.content}
                </Typography>
                <div className="flex items-center space-x-4">
                  <IconButton size="small" className="text-gray-500">
                    <ChatBubbleOutlineIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" className="text-gray-500">
                    <RepeatIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" className="text-gray-500">
                    <FavoriteBorderIcon fontSize="small" />
                    <Typography variant="caption" className="ml-1">
                      {reply.likes}
                    </Typography>
                  </IconButton>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Reply Input */}
        <div className="flex items-start space-x-3 mt-4">
          <Avatar 
            src="https://cdn.pixabay.com/photo/2023/10/24/01/42/art-8337653_1280.png"
            sx={{ width: 40, height: 40 }}
          />
          <div className="flex-1">
            <textarea
              placeholder="Tweet your reply"
              className="w-full bg-transparent border-none outline-none resize-none text-[15px] placeholder-gray-500"
              rows="2"
            />
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center space-x-2 text-[#1d9bf0]">
                {/* Add icons for media, GIF, poll, emoji, schedule */}
              </div>
              <Button 
                variant="contained" 
                className="bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white rounded-full font-bold px-4"
              >
                Reply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TweetDetails;