export async function getTikTokData(username: string) {
  try {
    const userRes = await fetch(
      `https://tiktok-api23.p.rapidapi.com/api/user/info?uniqueId=${username}`,
      {
        headers: {
          "X-RapidAPI-Key": process.env.RAPID_API_KEY!,
          "X-RapidAPI-Host": "tiktok-api23.p.rapidapi.com",
        },
      },
    );

    const userJson = await userRes.json();
    const user = userJson?.userInfo?.user;

    if (!user) return null;

    const secUid = user.secUid;

    const videoRes = await fetch(
      `https://tiktok-api23.p.rapidapi.com/api/user/posts?secUid=${secUid}&count=50&cursor=0`,
      {
        headers: {
          "X-RapidAPI-Key": process.env.RAPID_API_KEY!,
          "X-RapidAPI-Host": "tiktok-api23.p.rapidapi.com",
        },
      },
    );

    const videoJson = await videoRes.json();
    const itemList = videoJson?.data?.itemList || [];

    const last5 = itemList.slice(-5);

    const contents = last5.map((v: any) => ({
      title: v.desc || "No title",
      thumbnail: v.video?.cover || "",
      views: v.stats?.playCount || 0,
    }));

    const totalViews = itemList.reduce(
      (sum: number, v: any) => sum + (v.stats?.playCount || 0),
      0
    );

    return {
      name: user.nickname,
      avatar: user.avatarLarger,
      totalViews,
      contents,
    };
  } catch (err) {
    console.log("TikTok error:", err);
    return null;
  }
}