import type { MetadataRoute } from "next";

// Required for the static export (output: "export").
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dazzle Commerce",
    short_name: "Dazzle Commerce",
    description:
      "Dazzle Commerce is a full-service eCommerce agency for consumer brands selling direct and on marketplaces. SEO, paid media, CRO, retention and development.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#091325",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
