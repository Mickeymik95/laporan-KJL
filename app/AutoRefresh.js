"use client";

import { useEffect } from "react";

export default function AutoRefresh() {
  useEffect(() => {
    // Tetapkan masa 30 saat (30,000 milisaat)
    const timer = setInterval(() => {
      // Muat semula halaman secara paksa dan abaikan cache lama
      window.location.href = window.location.href;
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  return null;
}
