import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    name: 'Code With Zosh',
    username: 'codewithzosh',
    email: 'codewithzosh@test.com',
    profilePic: 'https://i.pravatar.cc/150?img=1',
    followers: 245,
    following: 156,
    tweets: 89,
    verified: true,
  },
  isAuthenticated: false, // Start with false to show login first
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      state.isAuthenticated = true;
      localStorage.setItem('twitter-user', JSON.stringify(state.user));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      localStorage.removeItem('twitter-user');
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('twitter-user', JSON.stringify(state.user));
    },
  },
});

export const { login, logout, updateProfile } = userSlice.actions;
export default userSlice.reducer;