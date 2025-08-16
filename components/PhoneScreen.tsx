
import React from 'react';
import { BatteryIcon, CheckmarkIcon, LteIcon, PhoneIcon, SignalIcon, WifiIcon } from './icons';

interface PhoneScreenProps {
  countdown: number;
}

const PhoneScreen: React.FC<PhoneScreenProps> = ({ countdown }) => {
  return (
    <div className="w-[380px] h-[800px] bg-black rounded-[40px] shadow-2xl p-4 border-4 border-gray-800 flex flex-col">
      {/* Notch/Camera Area */}
      <div className="w-full h-8 flex justify-center items-center">
        <div className="w-24 h-2 bg-gray-900 rounded-full"></div>
      </div>
      
      {/* Screen Content */}
      <div className="w-full flex-grow bg-[#2d2d2d] rounded-[20px] flex flex-col p-4 text-white font-sans">
        {/* Header */}
        <div className="flex justify-between items-center text-sm font-semibold text-gray-300">
          <span className="font-bold">SAMSUNG</span>
          <div className="flex items-center space-x-1.5">
            <LteIcon className="w-4 h-4" />
            <WifiIcon className="w-4 h-4" />
            <SignalIcon className="w-4 h-4" />
            <span className="text-xs">75%</span>
            <BatteryIcon className="w-6 h-6" />
            <span>18:49</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl font-bold tracking-wide">Device may explode</h1>
          <p className="text-lg mt-2 text-gray-300">Your Samsung Note 7 is overheating.</p>
          
          <div className="my-16">
            <span className="text-9xl font-mono font-bold">{countdown}</span>
          </div>
          
          <div className="w-full px-4 space-y-4">
            <button className="w-full bg-[#86efac] text-black font-bold py-4 rounded-2xl flex items-center justify-center shadow-md hover:bg-green-300 transition-colors">
              <CheckmarkIcon className="w-6 h-6 mr-3" />
              Shut down
            </button>
            <button className="w-full bg-[#f87171] text-black font-bold py-4 rounded-2xl flex items-center justify-center shadow-md hover:bg-red-400 transition-colors">
              <PhoneIcon className="w-6 h-6 mr-3" />
              Call 911
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneScreen;
