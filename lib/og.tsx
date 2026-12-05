import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

/** 1200×630 share card in the site's type and cobalt accent. */
export async function ogImage({ kicker, title, italic, footer }: { kicker: string; title: string; italic?: string; footer: string }) {
  const [serif, serifIt, mono] = await Promise.all([
    font("instrument-serif", "instrument-serif-latin-400-normal.woff"),
    font("instrument-serif", "instrument-serif-latin-400-italic.woff"),
    font("geist-mono", "geist-mono-latin-500-normal.woff"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F7F5F0", color: "#15171C", padding: 72, borderBottom: "18px solid #2F4FD8" }}>
        <div style={{ display: "flex", fontFamily: "Mono", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#2F4FD8" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Serif", fontSize: 112, lineHeight: 0.95, letterSpacing: -2 }}>
          <span>{title}</span>
          {italic && <span style={{ fontStyle: "italic", color: "#2F4FD8" }}>{italic}</span>}
        </div>
        <div style={{ display: "flex", fontFamily: "Mono", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#5D6069" }}>{footer}</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Serif", data: serif, style: "normal", weight: 400 },
        { name: "Serif", data: serifIt, style: "italic", weight: 400 },
        { name: "Mono", data: mono, style: "normal", weight: 500 },
      ],
    },
  );
}
