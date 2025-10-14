'use client';

import api from '@/features/axiosInstance';
import { useUserStore } from '@/utils/storages/user.store';
import { verificationUrlStore } from '@/utils/storages/verificationUrl.store';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const Login: React.FC = () => {
  const router = useRouter();
  const [otp, setOtp] = useState('');
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const {setUser} = useUserStore()
  const {verificationUrl} = verificationUrlStore()
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg(null);

    if (!otp) {
      setAlertMsg('Iltimos, 6 xonali kodni kiriting.');
      return;
    }

    if (otp.length !== 6) {
      setAlertMsg('Kod 6 xonali bo‘lishi kerak.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post(verificationUrl || "",{email : localStorage.getItem("email"), code : otp},{headers : {Authorization : `Bearer ${localStorage.getItem("sessionToken")}`}})

      const data = res.data;
      console.log(data)
      if(data.user){
        setUser(data.user)
      }
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.removeItem('sessionToken');

        router.push(data.routerUrl || '/');
      } else {
        setAlertMsg(data?.message ?? "Noma'lum javob olindi.");
      }
    } catch (err: any) {
      const msg = axios.isAxiosError(err)
        ? err.response?.data?.message || err.response?.data?.error || 'Server xatosi'
        : 'Nomaʼlum xatolik yuz berdi.';
      setAlertMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-sm bg-gray-800 text-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold mb-6 text-center">Verify OTP</h2>

        {alertMsg && (
          <div className="mb-4 p-3 rounded-md bg-red-700/90 border border-red-600 flex items-start justify-between">
            <div className="mr-2">
              <strong className="block text-sm">Xabar</strong>
              <p className="text-sm text-red-50 mt-1">{alertMsg}</p>
            </div>
            <button
              onClick={() => setAlertMsg(null)}
              className="text-red-100 hover:text-white ml-2 p-1 rounded-md"
              aria-label="Close alert"
            >
              ✕
            </button>
          </div>
        )}

        <form onSubmit={handleVerifyOtp}>
          <div className="mb-6">
            <label htmlFor="otp" className="block text-sm font-medium text-gray-300">
              6 xonali kod
            </label>
            <input
              id="otp"
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full mt-2 p-3 tracking-widest text-center text-xl bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="______"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              loading ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
            disabled={loading}
          >
            {loading ? 'Tekshirilmoqda...' : 'Kodni Tasdiqlash'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
