'use client';

import { useEffect } from 'react';

export default function AutoRefresh() {
  useEffect(() => {
    // 10000 bermaksud 10,000 milisaat = 10 saat
    const timer = setInterval(() => {
      window.location.reload(); // Arahan untuk refresh page
    }, 10000);

    // Hentikan timer jika pengguna keluar dari halaman ini
    return () => clearInterval(timer);
  }, []);

  return null; // Tiada apa-apa yang akan dipaparkan di skrin
}
