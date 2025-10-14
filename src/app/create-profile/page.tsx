"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Profile } from "@/features";
import { useUserStore } from "@/utils/storages/user.store";

const CreateProfile: React.FC = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { setUser } = useUserStore();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("username", username);
    formData.append("bio", bio);
    if (avatarFile) formData.append("avatar", avatarFile);

    Profile.createProfile(formData)
      .then((data) => {
        if (data?.user?.avatar) {
          const baseUrl =
            process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
          data.user.avatar = `${baseUrl}/${data.user.avatar.replace(/\\/g, "/")}`;
        }

        setUser(data.user);
        router.push("/");
      })
      .catch((err) => {
        alert(err.message || "Failed to create profile!");
        console.log(err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="w-full flex justify-center items-center p-6 bg-gray-900 min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white rounded-2xl shadow-xl max-w-lg w-full p-6 space-y-5"
      >
        <h2 className="text-2xl font-bold text-center">Create Profile</h2>

        <div className="flex flex-col items-center">
          <label
            htmlFor="avatar"
            className="cursor-pointer relative w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500 shadow-md"
          >
            <Image
              src={avatarPreview ?? "/default-avatar.png"}
              alt="Avatar Preview"
              fill
              className="object-cover"
            />
          </label>
          <input
            type="file"
            id="avatar"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
          <p className="text-sm text-gray-400 mt-2">Click avatar to upload</p>
        </div>

        {/* Qolgan kod o‘zgartirilmagan */}
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-1/2 p-3 border rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-1/2 p-3 border rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 border rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <textarea
          placeholder="Bio"
          rows={3}
          className="w-full p-3 border rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow-md disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Profile"}
        </button>
      </form>
    </div>
  );
};

export default CreateProfile;
