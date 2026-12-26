import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "../../../content";
import { getStories } from "../../../stories";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return ["home", ...(await getStories()).map((s) => s.slug)].map((name) => ({
    file: `${name}.png`,
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const slug = (await params).file.replace(/\.png$/, "");
  const story = (await getStories()).find((s) => s.slug === slug);
  const root = process.cwd();
  const [font, photo] = await Promise.all([
    readFile(path.join(root, "src/assets/Poppins-SemiBold.ttf")),
    readFile(path.join(root, "public/tomas.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 80px",
        background: "#faf6f0",
        color: "#1c1813",
        borderBottom: "20px solid #f2600c",
        fontFamily: "Poppins",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
        <div style={{ display: "flex", fontSize: 28, color: "#b84704" }}>
          {story ? `${profile.name} - Project story` : profile.role}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            letterSpacing: -4,
            lineHeight: 1.15,
          }}
        >
          {story ? story.title : profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 32,
            color: "#4b453d",
          }}
        >
          {story
            ? story.dek
            : "Backend at Blip, fullstack on my own projects, and teaching programming at ISEP."}
        </div>
      </div>
      <img
        src={`data:image/jpeg;base64,${photo}`}
        alt=""
        width={320}
        height={400}
        style={{ borderRadius: 20, objectFit: "cover" }}
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Poppins", data: font, weight: 600, style: "normal" }],
    },
  );
}
