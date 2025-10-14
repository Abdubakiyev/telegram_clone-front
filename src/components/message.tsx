'use client';

import AttachFileIcon from '@mui/icons-material/AttachFile';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import MicIcon from '@mui/icons-material/Mic';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PhoneIcon from '@mui/icons-material/Phone';
import SearchIcon from '@mui/icons-material/Search';
import SendIcon from '@mui/icons-material/Send';
import VideocamIcon from '@mui/icons-material/Videocam';
import React from 'react';

const Message = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center">
          <div className="relative">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold mr-3 bg-gray-600">
              A
            </div>
            <div className="absolute bottom-0 right-3 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
          </div>
          <div>
            <h2 className="font-semibold text-white">Chat Name</h2>
            <p className="text-xs text-gray-400">online</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <SearchIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <PhoneIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <VideocamIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <MoreVertIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="flex justify-start">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-semibold mr-2 mt-2 flex-shrink-0">
            U
          </div>
          <div className="max-w-md px-4 py-2 rounded-2xl bg-gray-700 text-white shadow-lg">
            <p className="text-sm whitespace-pre-line break-words">
              Salom, bu test xabar.
            </p>
            <div className="flex items-center justify-end mt-1 text-xs text-gray-300">
              <span>12:45</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="max-w-md px-4 py-2 rounded-2xl bg-[#182533] text-white shadow-lg">
            <p className="text-sm whitespace-pre-line break-words">
              Salom! Qandaysiz?
            </p>
            <div className="flex items-center justify-end mt-1 text-xs text-gray-300">
              <span>12:46</span>
              <span className="ml-1">✓✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <AttachFileIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <div className="flex-1 bg-gray-700 rounded-full px-4 py-2 flex items-center">
            <input
              type="text"
              placeholder="xabar yozing..."
              className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-sm"
            />
            <EmojiEmotionsIcon className="w-5 h-5 text-gray-400 cursor-pointer ml-2 hover:text-white transition-colors" />
          </div>
          <SendIcon className="w-5 h-5 text-blue-400 cursor-pointer hover:text-blue-300 transition-colors" />
          <CameraAltIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          <MicIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Message;
