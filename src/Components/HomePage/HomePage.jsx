import React, { useState } from 'react';
import Navigation from '../Navigation/Navigation';
import HomeSection from '../HomeSection/HomeSection';
import RightPart from '../RightPart/RightPart';
import { Box } from '@mui/material';

const HomePage = () => {
  const [tweetModalOpen, setTweetModalOpen] = useState(false);

  return (
    <Box className="flex min-h-screen bg-black text-white">
      {/* Left Navigation - Fixed */}
      <Box 
        className="hidden lg:flex w-[275px] xl:w-[320px] sticky top-0 h-screen"
        sx={{
          borderRight: '1px solid #2f3336'
        }}
      >
        <Navigation onTweetClick={() => setTweetModalOpen(true)} />
      </Box>

      {/* Main Content - Scrollable */}
      <Box 
        className="flex-1 min-w-0 max-w-[600px] mx-auto"
        sx={{
          borderLeft: '1px solid #2f3336',
          borderRight: '1px solid #2f3336'
        }}
      >
        <HomeSection 
          tweetModalOpen={tweetModalOpen}
          setTweetModalOpen={setTweetModalOpen}
        />
      </Box>

      {/* Right Sidebar */}
      <Box 
        className="hidden lg:block w-[350px] xl:w-[380px] sticky top-0 h-screen overflow-y-auto"
        sx={{
          borderLeft: '1px solid #2f3336'
        }}
      >
        <RightPart />
      </Box>
    </Box>
  );
};

export default HomePage;