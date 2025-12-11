import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../redux/userSlice";
import { useNavigate } from "react-router-dom";
import TwitterIcon from '@mui/icons-material/Twitter';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { IconButton, InputAdornment, TextField } from '@mui/material';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Demo users for testing
  const demoUsers = [
    { email: "demo@twitter.com", password: "demo123", name: "Demo User" },
    { email: "user@test.com", password: "test123", name: "Test User" },
    { email: "codewithzosh@test.com", password: "twitter123", name: "Code With Zosh" }
  ];

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call with delay
    setTimeout(() => {
      // Check if credentials match any demo user
      const user = demoUsers.find(
        u => u.email === email && u.password === password
      );

      if (user) {
        dispatch(login({ 
          email: user.email, 
          name: user.name,
          username: user.email.split('@')[0],
          profilePic: "https://cdn.pixabay.com/photo/2023/10/24/01/42/art-8337653_1280.png"
        }));
        navigate("/");
      } else {
        setError("Invalid email or password. Try: demo@twitter.com / demo123");
      }
      setIsLoading(false);
    }, 1000);
  }

  // Quick login for demo
  function handleQuickLogin(demoEmail, demoPassword) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setTimeout(() => {
      const demoUser = demoUsers.find(u => u.email === demoEmail);
      dispatch(login({ 
        email: demoUser.email, 
        name: demoUser.name,
        username: demoUser.email.split('@')[0],
        profilePic: "https://cdn.pixabay.com/photo/2023/10/24/01/42/art-8337653_1280.png"
      }));
      navigate("/");
    }, 500);
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* LEFT SIDE - Twitter Logo & Info */}
      <div className="hidden lg:flex lg:w-2/3 bg-gradient-to-br from-blue-900 to-purple-900 p-12 flex-col justify-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

        {/* Twitter Logo */}
        <div className="relative z-10">
          <TwitterIcon className="text-white w-96 h-96 opacity-90 mb-8" />
        </div>

        {/* Taglines */}
        <div className="relative z-10 space-y-8 max-w-xl">
          <h1 className="text-6xl font-bold leading-snug">
            See what's happening in the world right now
          </h1>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="font-bold">📰</span>
              </div>
              <p className="text-2xl">Join the conversation.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="font-bold">👥</span>
              </div>
              <p className="text-2xl">Connect with people around the world.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="font-bold">💬</span>
              </div>
              <p className="text-2xl">Share your thoughts and ideas.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-12 text-gray-300">
          <p className="text-lg">Already have an account? <span className="text-blue-400 font-semibold cursor-pointer hover:underline">Sign in</span></p>
        </div>
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="w-full lg:w-1/3 bg-black p-8 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8">
            <TwitterIcon className="text-white w-12 h-12" />
          </div>

          <h1 className="text-5xl font-black mb-10">Join today.</h1>

          {/* Quick Login Buttons */}
          <div className="mb-8">
            <p className="text-gray-400 mb-4">Try quick login with demo accounts:</p>
            <div className="space-y-2">
              {demoUsers.map((user, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickLogin(user.email, user.password)}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-full transition duration-200 flex items-center justify-between"
                >
                  <span>{user.name}</span>
                  <span className="text-blue-400 text-sm">Click to login</span>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-700"></div>
            <span className="px-4 text-gray-500">Or continue with</span>
            <div className="flex-grow border-t border-gray-700"></div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-4">
            <button 
              className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-full transition duration-200 flex items-center justify-center space-x-2"
            >
              <GoogleIcon />
              <span>Sign up with Google</span>
            </button>

            <button 
              className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-full transition duration-200 flex items-center justify-center space-x-2"
            >
              <AppleIcon />
              <span>Sign up with Apple</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-700"></div>
            <span className="px-4 text-gray-500">Or</span>
            <div className="flex-grow border-t border-gray-700"></div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <TextField
              fullWidth
              label="Email, or username"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-900 rounded-lg"
              InputProps={{
                className: "text-white",
              }}
              InputLabelProps={{
                className: "text-gray-400",
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#374151',
                  },
                  '&:hover fieldset': {
                    borderColor: '#4B5563',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3B82F6',
                  },
                },
              }}
            />

            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              label="Password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-900 rounded-lg"
              InputProps={{
                className: "text-white",
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? (
                        <VisibilityOff className="text-gray-400" />
                      ) : (
                        <Visibility className="text-gray-400" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                className: "text-gray-400",
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#374151',
                  },
                  '&:hover fieldset': {
                    borderColor: '#4B5563',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#3B82F6',
                  },
                },
              }}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white hover:bg-gray-200 text-black font-bold py-3 rounded-full transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin mr-2"></div>
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Terms */}
          <p className="text-xs text-gray-500 mt-8">
            By signing up, you agree to the{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">Terms of Service</span>{" "}
            and{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">Privacy Policy</span>,{" "}
            including{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">Cookie Use</span>.
          </p>

          {/* Sign up link */}
          <div className="mt-10 pt-6 border-t border-gray-800">
            <p className="text-gray-400">
              Don't have an account?{" "}
              <span className="text-blue-400 font-semibold hover:underline cursor-pointer">
                Sign up
              </span>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-12 text-xs text-gray-500 flex flex-wrap gap-3">
            <span className="hover:text-gray-300 cursor-pointer">About</span>
            <span className="hover:text-gray-300 cursor-pointer">Help Center</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Cookie Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Accessibility</span>
            <span className="hover:text-gray-300 cursor-pointer">Ads info</span>
            <span className="hover:text-gray-300 cursor-pointer">Blog</span>
            <span className="hover:text-gray-300 cursor-pointer">Status</span>
            <span className="hover:text-gray-300 cursor-pointer">Careers</span>
            <span className="hover:text-gray-300 cursor-pointer">Brand Resources</span>
            <span className="hover:text-gray-300 cursor-pointer">Advertising</span>
            <span className="hover:text-gray-300 cursor-pointer">Marketing</span>
            <span className="hover:text-gray-300 cursor-pointer">Twitter for Business</span>
            <span className="hover:text-gray-300 cursor-pointer">Developers</span>
            <span className="hover:text-gray-300 cursor-pointer">Directory</span>
            <span className="hover:text-gray-300 cursor-pointer">Settings</span>
            <span>© 2024 Twitter Clone</span>
          </div>
        </div>
      </div>
    </div>
  );
}