import React from 'react';

const PerspectiveGrid = () => {
  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-gray-900">
      {/* Perspective Grid in Background */}
      <div className="grid-background absolute inset-0">
        {Array(400)
          .fill('')
          .map((_, index) => (
            <div key={index} className="grid-box"></div>
          ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-4xl text-white">Hover on the grid</div>
    </div>
  );
};

export default PerspectiveGrid;
