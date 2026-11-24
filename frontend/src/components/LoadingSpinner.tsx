import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[300px] space-y-4">
      <div className="relative w-16 h-16 animate-spin">
        <div className="absolute inset-0 border-4 border-black rounded-xl bg-[#FFE600] shadow-[4px_4px_0px_#000]"></div>
      </div>
      <p className="font-black text-black text-lg tracking-wider uppercase bg-[#38D9A9] px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000] rounded">
        Loading NovaThreads...
      </p>
    </div>
  );
};

export default LoadingSpinner;
