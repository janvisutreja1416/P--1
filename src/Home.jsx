import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-xl">

        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full text-white text-3xl font-bold shadow-lg">
            R
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mt-5">
            Welcome to React 🚀
          </h1>

          <p className="text-gray-500 mt-2">
            My First React Application
          </p>
        </div>

        {/* Description */}
        <div className="mt-8 bg-gray-50 rounded-2xl p-6">
         

          <p className="text-gray-600 mt-3 leading-7">
            This is a simple React application created using
            JSX and functional components.
          </p>

          <p className="text-gray-600 mt-2">
            React makes it easy to build beautiful user interfaces.
          </p>
        </div>



        {/* Footer */}
        <div className="mt-8 text-center">
          <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
            Explore React
          </button>

          <p className="text-sm text-gray-400 mt-4">
            Created using React & JSX
          </p>
        </div>

      </div>
    </div>
  );
}

export default Home;