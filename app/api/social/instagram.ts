export async function getInstagramReels(username: string) {
  try {
    const userRes = await fetch(
      `https://ig-scraper5.p.rapidapi.com/user/details?username=${username}`,
      {
        headers: {
          "x-rapidapi-key": process.env.RAPID_API_KEY!,
          "x-rapidapi-host": "ig-scraper5.p.rapidapi.com",
        },
      },
    );
    const userJson = await userRes.json();
    const user = userJson?.user || userJson?.data?.user || userJson?.data;
    if (!user) return null;

    const userId = user.id || user.pk;
    if (!userId) return null;

    const reelsRes = await fetch(
      `https://ig-scraper5.p.rapidapi.com/user/reels?user_id=${userId}`,
      {
        headers: {
          "x-rapidapi-key": process.env.RAPID_API_KEY!,
          "x-rapidapi-host": "ig-scraper5.p.rapidapi.com",
        },
      },
    );
    const reelsJson = await reelsRes.json();
    const reels = reelsJson?.items || [];

    const last5Reels = reels.slice(0, 5);
    const contents = last5Reels.map((item: any) => {
      const media = item.node.media;

      return {
        title: media?.caption?.text || "No caption",
        thumbnail:
          media?.image_versions2?.candidates?.[0]?.url ||
          media?.thumbnail_url ||
          "",
        views: media?.play_count || 0,
      };
    });
    const totalViews = reels.reduce(
      (sum: number, v: any) => sum + v.node?.media?.play_count,
      0,
    );
    return {
      name: user.username || user.full_name || username,
      avatar:
        user.hd_profile_pic_versions?.[0]?.url || user.profile_pic_url || "",
      totalViews,
      contents,
    };
  } catch (err) {
    console.log("Instagram Reels error:", err);
    return null;
  }
}
