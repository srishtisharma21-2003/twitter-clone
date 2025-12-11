import React from "react";

const Authentication = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">Welcome to Twitter Clone</h1>
        <div className="space-y-4">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-full">
            Sign in with Google
          </button>
          <button className="w-full bg-black hover:bg-gray-900 text-white font-semibold py-3 px-4 rounded-full">
            Sign in with GitHub
          </button>
          <div className="text-center">
            <a href="/" className="text-blue-500 hover:underline">
              Skip authentication for now →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Authentication;