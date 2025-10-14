'use client'

import Chats from "@/components/Chats";
import Folder from "@/components/Folder";
import Info from "@/components/Info";
import Message from "@/components/message";
import { Users } from "@/features";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function Page() {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chatData, setChatData] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const tokenKeys = ['accessToken', 'sessionToken'];
    const hasToken = tokenKeys.some((k) => {
      try {
        const v = localStorage.getItem(k);
        return !!v;
      } catch {
        return false;
      }
    });

    if (!hasToken) {
      router.replace('/register');
    }
  }, [router]);
  const {data : MyData} = Users.useMyUser()
  const handleChatSelect = (chatId: string, chatData: any) => {
    setSelectedChatId(chatId);
    setChatData(chatData); 
  };
  console.log(MyData)
  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-20 bg-gray-900">
        <Folder />
      </div>

      <div className="w-[300px] bg-gray-800 border-l border-gray-700">
        <Chats onChatSelect={handleChatSelect} selectedChatId={selectedChatId} />
      </div>

      <div className="flex-1 bg-gray-900">
        <Message/>
      </div>

      <div className="w-[350px] bg-gray-800 border-l border-gray-700 hidden lg:block">
        {
          MyData ? <Info Mydata={MyData}/> : "Salom"
        }
      </div>
    </div>
  );
}

export default Page;
