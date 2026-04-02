"use client";

import { useState } from "react";
import SocialCard from "./SocialCard";
import { FaYoutube } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import { AiOutlineInstagram } from "react-icons/ai";

export default function Dashboard() {
  const [youtube, setYoutube] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [instagram, setInstagram] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!youtube && !tiktok && !instagram) return;

    setLoading(true);
    try {
      const res = await fetch(
        `/api/social?youtube=${youtube}&tiktok=${tiktok}&instagram=${instagram}`,
      );
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <main className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-5xl mx-auto space-y-8'>
        <div>
          <h1 className='text-3xl font-bold'>Social Dashboard</h1>
          <p className='text-gray-500 text-sm'>
            Track YouTube, TikTok & Instagram
          </p>
        </div>

        <div className='flex gap-3 flex-wrap'>
          <input
            placeholder='YouTube (mrbeast)'
            className='border p-3 rounded-xl'
            value={youtube}
            onChange={(e) => setYoutube(e.target.value)}
          />

          <input
            placeholder='TikTok'
            className='border p-3 rounded-xl'
            value={tiktok}
            onChange={(e) => setTiktok(e.target.value)}
          />

          <input
            placeholder='Instagram'
            className='border p-3 rounded-xl'
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
          />

          <button
            onClick={handleFetch}
            className='bg-black text-white px-6 py-3 rounded-xl'
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {loading && (
          <div className='flex items-center justify-center space-x-2'>
            <div className='w-5 h-5 border-4 border-gray-300 border-t-black rounded-full animate-spin'></div>
            <span className='text-gray-500'>Loading...</span>
          </div>
        )}

        {data && (
          <>
            <SocialCard
              data={data.youtube}
              title={
                <span className='flex items-center gap-2'>
                  <FaYoutube className='inline text-red-600' />
                  Youtube
                </span>
              }
            />
            <SocialCard
              data={data.tiktok}
              title={
                <span className='flex items-center gap-2'>
                  <SiTiktok className='text-black' />
                  TikTok
                </span>
              }
            />
            <SocialCard
              data={data.instagram}
              title={
                <span className='flex items-center gap-2'>
                  <AiOutlineInstagram className='inline text-pink-500' />
                  Instagram
                </span>
              }
            />
          </>
        )}

        {!loading && !data && (
          <p className='text-center text-gray-400'>
            Enter your username to get started
          </p>
        )}
      </div>
    </main>
  );
}
