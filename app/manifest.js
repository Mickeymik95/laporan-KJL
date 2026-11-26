export default function manifest() {
  return {
    name: "Sistem Laporan KJL",
    short_name: "Laporan KJL",
    description: "Sistem Laporan Jabatan Sekuriti",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/219.jpg",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/512.jpg",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}