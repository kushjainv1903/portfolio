import { ImageResponse } from "next/og";
import sharp from "sharp";
import { join } from "node:path";
import { owner } from "@/data/portfolio";

export const dynamic = "force-static";
export async function GET() {
  const image = await sharp(join(process.cwd(), "public/images/night.webp"))
    .resize(1200, 630)
    .jpeg({ quality: 94 })
    .toBuffer();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        paddingLeft: 78,
        flexDirection: "column",
        backgroundColor: "#07070b",
        backgroundImage:
          "url(data:image/jpeg;base64," + image.toString("base64") + ")",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 100,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        {owner.name}
        <span style={{ color: "#ac79ff" }}>.</span>
      </div>
      <div style={{ fontSize: 36, color: "#c8adff" }}>{owner.role}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
