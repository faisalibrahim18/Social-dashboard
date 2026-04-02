export async function getYoutubeData(channel: string) {
  const API_KEY = process.env.YOUTUBE_API_KEY;

  const searchRes = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${channel}&type=channel&key=${API_KEY}`
  );
  const searchData = await searchRes.json();

  const channelId = searchData.items?.[0]?.id?.channelId;
  if (!channelId) return null;

  const channelRes = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${API_KEY}`
  );
  const channelData = await channelRes.json();

  const videoRes = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=5&order=date&type=video&key=${API_KEY}`
  );
  const videoData = await videoRes.json();

  const videoIds = videoData.items.map((v: any) => v.id.videoId).join(",");

  const statsRes = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${API_KEY}`
  );
  const statsData = await statsRes.json();

  const contents = videoData.items.map((v: any, i: number) => ({
    title: v.snippet.title,
    thumbnail: v.snippet.thumbnails.medium.url,
    views: statsData.items[i]?.statistics?.viewCount || 0,
  }));

  return {
    name: channelData.items[0].snippet.title,
    avatar: channelData.items[0].snippet.thumbnails.default.url,
    totalViews: channelData.items[0].statistics.viewCount,
    contents,
  };
}