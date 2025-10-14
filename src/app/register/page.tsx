'use client';

import { verificationUrlStore } from '@/utils/storages/verificationUrl.store';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const {setVerificationUrl} = verificationUrlStore()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg(null);
  
    if (!email) {
      setAlertMsg('Iltimos, email kiriting');
      return;
    }
  
    setLoading(true);
  
    try {
      console.log(email)

      const res = await axios.post(`http://localhost:3000/api/auth/send-otp`, { email }, {
        headers: { 'Content-Type': 'application/json' },
      });
  
      const { sessionToken,verificationUrl } = res.data;
      console.log(res.data);
      
      
      setVerificationUrl(verificationUrl)
      if (sessionToken) {
        localStorage.setItem('sessionToken', sessionToken);
      }
      localStorage.setItem('email', email);
  
      router.push('/verify');
  
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        const msg =
          err.response?.data?.message ||
          err.response?.data?.error ||
          'Server xatosi';
        setAlertMsg(msg);
      } else {
        setAlertMsg('Nomaʼlum xatolik yuz berdi.');
      }
      console.log(err)
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-sm bg-gray-800 text-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold mb-6 text-center">Ro‘yxatdan o‘tish</h2>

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

        <form onSubmit={handleRegister}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full mt-2 p-3 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Emailingizni kiriting"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={loading}
          >
            {loading ? 'Kuting...' : 'Ro‘yxatdan o‘tish'}
          </button>

          <p className="text-[#cfcfcf] mt-4 text-center">
            Akkauntingiz bormi?{' '}
            <span
              className="cursor-pointer hover:underline text-indigo-400"
              onClick={() => router.push('/login')}
            >
              Kirish
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
