import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yayasan Cahaya Ilmu Nusantara",
    short_name: "Cahaya Ilmu",
    description:
      "Portal resmi Yayasan Cahaya Ilmu Nusantara — beasiswa yatim/dhuafa, perpustakaan desa, relawan pengajar, dan laporan transparansi dana terbuka.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9faf9",
    theme_color: "#065f46",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
