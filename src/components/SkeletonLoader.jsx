import React from 'react';

function SkeletonLoader() {
  return (
    <div className="container mx-auto p-4 md:p-8 animate-pulse">
      <div className="bg-gray-200 h-6 w-1/4 rounded mb-6"></div>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="bg-gray-200 w-full h-64 rounded-lg mb-4"></div>
        <div className="bg-gray-200 h-10 w-3/4 rounded mb-2"></div>
        <div className="bg-gray-200 h-6 w-1/2 rounded mb-4"></div>
        <div className="space-y-2">
          <div className="bg-gray-200 h-4 w-full rounded"></div>
          <div className="bg-gray-200 h-4 w-5/6 rounded"></div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="bg-gray-200 h-8 w-1/3 rounded mb-4"></div>
        <div className="space-y-4">
          <div className="bg-gray-200 h-12 w-full rounded"></div>
          <div className="bg-gray-200 h-12 w-full rounded"></div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonLoader;