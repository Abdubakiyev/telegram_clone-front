'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ProfileProps {
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
  avatarUrl?: string;
}

const ProfileCard: React.FC<ProfileProps> = ({
  firstName,
  lastName,
  username,
  bio,
  avatarUrl,
}) => {
  const fullName = `${firstName ?? ''} ${lastName ?? ''}`.trim();
  const router = useRouter();

  // 🔹 Share handler
  const handleShare = async () => {
    const profileUrl = `${window.location.origin}/profile/${username || ''}`;
    const shareData = {
      title: `${fullName || username}'s Profile`,
      text: 'Check out this profile!',
      url: profileUrl,
    };
  
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(profileUrl);
        alert('Profile URL copied to clipboard!');
      }
    } catch (error) {
      console.warn('Share not supported, copying link instead.');
      await navigator.clipboard.writeText(profileUrl);
      alert('Profile URL copied to clipboard!');
    }
  };  

  return (
    <div className="w-full flex justify-center items-center p-6 bg-black min-h-screen">
      <div className="bg-gray-900 text-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-32"></div>

        <div className="flex justify-center -mt-16">
          <Image
            src={avatarUrl ?? '/default-avatar.png'}
            alt="Profile Avatar"
            width={120}
            height={120}
            className="rounded-full border-4 border-gray-900 shadow-md"
          />
        </div>

        <div className="p-6 text-center">
          <h2 className="text-2xl font-bold">{fullName || 'No Name'}</h2>
          {username && <p className="text-gray-400 text-sm">@{username}</p>}
          {bio && <p className="mt-3 text-gray-300 text-sm">{bio}</p>}
        </div>

        <div className="px-6 pb-6 flex justify-center gap-4">
          <button
            onClick={() => router.push('/create-profile')}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-md"
          >
            Edit Profile
          </button>
          <button
            onClick={handleShare}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-300 shadow-md"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
