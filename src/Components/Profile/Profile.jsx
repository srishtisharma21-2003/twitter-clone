import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import TweetCard from '../HomeSection/TweetCard';

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tweets');
  const [isFollowing, setIsFollowing] = useState(false);

  const userProfile = {
    name: "Code With Josh",
    username: "@codewithzosh",
    bio: "Full stack developer | React & Spring Boot enthusiast",
    following: 150,
    followers: 324,
    profileImage: "https://i.pravatar.cc/150?img=1",
    coverImage: "https://picsum.photos/1200/300?random=1"
  };

  const userTweets = [
    {
      id: 101,
      username: userProfile.name,
      handle: userProfile.username,
      time: "2m",
      verified: true,
      content: "twitter clone - full stack project with spring boot and react",
      likes: 21,
      retweets: 10,
      replies: 43,
      views: 1200
    },
    {
      id: 102,
      username: userProfile.name,
      handle: userProfile.username,
      time: "1h",
      verified: true,
      content: "Just deployed my new project! Check it out!",
      image: "https://picsum.photos/600/400?random=2",
      likes: 89,
      retweets: 32,
      replies: 12,
      views: 5400
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-black/95 border-b border-gray-800 p-4">
        <div className="flex items-center">
          <IconButton onClick={() => navigate(-1)} className="text-white mr-4">
            <KeyboardBackspaceIcon />
          </IconButton>
          <div>
            <h1 className="text-xl font-bold">{userProfile.name}</h1>
            <p className="text-gray-500 text-sm">3 Tweets</p>
          </div>
        </div>
      </div>

      {/* Cover Photo */}
      <div className="h-48 relative">
        <img src={userProfile.coverImage} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute -bottom-16 left-4">
          <img 
            src={userProfile.profileImage} 
            alt="Profile" 
            className="w-32 h-32 rounded-full border-4 border-black"
          />
        </div>
      </div>

      {/* Profile Actions */}
      <div className="flex justify-end px-4 pt-20 pb-4">
        <Button
          variant={isFollowing ? "outlined" : "contained"}
          className={`rounded-full font-bold ${isFollowing ? 'border-gray-600 text-white' : 'bg-white text-black'}`}
          onClick={() => setIsFollowing(!isFollowing)}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </Button>
      </div>

      {/* Profile Info */}
      <div className="px-4 pb-4">
        <h2 className="text-2xl font-bold">{userProfile.name}</h2>
        <p className="text-gray-500">{userProfile.username}</p>
        <p className="my-3">{userProfile.bio}</p>
        
        <div className="flex gap-4 mt-4">
          <div className="hover:underline cursor-pointer">
            <span className="font-bold">{userProfile.following}</span>
            <span className="text-gray-500 ml-1">Following</span>
          </div>
          <div className="hover:underline cursor-pointer">
            <span className="font-bold">{userProfile.followers}</span>
            <span className="text-gray-500 ml-1">Followers</span>
          </div>
        </div>
      </div>

      {/* Simple Tabs */}
      <div className="flex border-b border-gray-800">
        {['tweets', 'replies', 'media', 'likes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-center font-bold capitalize ${
              activeTab === tab 
                ? 'text-white border-b-4 border-blue-500' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'tweets' && userTweets.map(tweet => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))}
        {activeTab !== 'tweets' && (
          <div className="p-8 text-center text-gray-500">
            No {activeTab} yet
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;