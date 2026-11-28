"use client";

import { useEffect } from "react";

export default function AutoRefresh() {
  useEffect(() => {
    const timer = setInterval(() => {
      window.location.href = window.location.href;
    }, 1800000);

    return () => clearInterval(timer);
  }, []);

  return null;
}
