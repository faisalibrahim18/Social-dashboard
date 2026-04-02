import { NextResponse } from "next/server";
import { getTikTokData } from "./tiktok";
import { getYoutubeData } from "./youtube";
import { getInstagramReels } from "./instagram";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const youtube = searchParams.get("youtube");
  const tiktok = searchParams.get("tiktok");
  const instagram = searchParams.get("instagram");

  const [ytData, ttData, igData] = await Promise.all([
    youtube ? getYoutubeData(youtube) : null,
    tiktok ? getTikTokData(tiktok) : null,
    instagram ? getInstagramReels(instagram) : null,
  ]);

  return NextResponse.json({
    youtube: ytData,
    tiktok: ttData,
    instagram: igData
  });
}