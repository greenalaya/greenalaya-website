import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

/**
 * Social share card (1200×630) used when a page has no photo of its own:
 * the page title on dark green, with a picture on the right.
 *
 *   /og?title=About%20us
 *   /og?title=Chinari&image=/images/projects/chinari-logo.png&fit=contain
 */

const defaultImage = siteConfig.images.communityHero;
const maxTitleLength = 110;

/** Only the site's own PNG and JPEG images (the formats the renderer reads). */
function safeImagePath(value: string | null) {
  if (!value || !value.startsWith("/images/") || value.includes("..")) return defaultImage;
  return /\.(png|jpe?g)$/i.test(value) ? value : defaultImage;
}

/**
 * The picture as a data URL. The renderer refuses to fetch from local addresses, so the site's
 * own files are loaded here and handed over. Null if the file can't be loaded.
 */
async function loadImage(path: string, origin: string) {
  const response = await fetch(new URL(path, origin)).catch(() => null);
  if (!response?.ok) return null;
  const file = Buffer.from(await response.arrayBuffer());
  // Read from the file itself: some of the site's JPEGs are named .png. PNGs start with 0x89.
  const type = file[0] === 0x89 ? "image/png" : "image/jpeg";
  return `data:${type};base64,${file.toString("base64")}`;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const rawTitle = searchParams.get("title")?.trim() || siteConfig.name;
  const title =
    rawTitle.length > maxTitleLength ? `${rawTitle.slice(0, maxTitleLength - 1)}…` : rawTitle;
  const contain = searchParams.get("fit") === "contain";
  const [image, logo] = await Promise.all([
    loadImage(safeImagePath(searchParams.get("image")), origin),
    loadImage("/logo.png", origin),
  ]);
  const domain = new URL(siteConfig.url).host.replace(/^www\./, "");
  const titleSize = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#07150b",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: contain ? 520 : 620,
            height: 630,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: contain ? "#eef6ef" : "#07150b",
          }}
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not HTML
            <img
              src={image}
              alt=""
              width={contain ? 400 : 620}
              height={contain ? 480 : 630}
              style={{ objectFit: contain ? "contain" : "cover" }}
            />
          ) : null}
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            // Photos fade in behind the text; logos and covers sit on a clean light panel.
            backgroundImage: contain
              ? "linear-gradient(90deg, #07150b 0%, #07150b 56.6%, rgba(7,21,11,0) 56.6%)"
              : "linear-gradient(90deg, #07150b 0%, #07150b 48%, rgba(7,21,11,0.55) 62%, rgba(7,21,11,0) 78%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 700,
            height: "100%",
            padding: "56px 0 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 76,
                height: 76,
                borderRadius: 18,
                backgroundColor: "#ffffff",
              }}
            >
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not HTML
                <img src={logo} alt="" width={60} height={60} />
              ) : null}
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: "#ffffff" }}>{siteConfig.name}</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 5, borderRadius: 3, backgroundColor: "#8bd88f" }} />
            <div style={{ fontSize: 26, color: "#8bd88f" }}>{domain}</div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
    },
  );
}
