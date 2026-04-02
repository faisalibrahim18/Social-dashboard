import Image from "next/image";
import { AiOutlineEye } from "react-icons/ai";

export default function SocialCard({ data, title }: any) {
  if (!data) return null;

  const formatNumber = (num: number) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return num.toString();
  };

  return (
    <div className='bg-white p-5 rounded-xl shadow mb-5'>
      <h2 className='font-bold mb-3'>{title}</h2>

      <div className='flex items-center gap-4 mb-4'>
        <Image
          src={data.avatar}
          alt='Avatar'
          width={56}
          height={56}
          className='w-14 h-14 rounded-full'
        />
        <div>
          <p className='font-semibold'>{data.name}</p>
          <p className='text-sm text-gray-500'>
            {formatNumber(data.totalViews)} views
          </p>
        </div>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-5 gap-3'>
        {data.contents?.length === 0 ? (
          <p className='text-sm text-gray-400'>No videos found</p>
        ) : (
          data.contents.map((v: any, i: number) => (
            <div key={i}>
              <div className='w-full h-36 overflow-hidden rounded-lg'>
                <img src={v.thumbnail} className='w-full h-full object-cover' />
              </div>
              <p className='text-xs line-clamp-2'>{v.title}</p>
              <p className='text-xs text-gray-500'>
                <AiOutlineEye className='inline' />
                <span>{formatNumber(v.views)} views</span>
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
