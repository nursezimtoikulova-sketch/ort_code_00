"use client";

import { useEffect } from "react";

/** Биринчи жолу келгенде браузерге аноним профиль идентификаторун орнотот */
export function ProfileInit() {
  useEffect(() => {
    const has = document.cookie.split("; ").some((c) => c.startsWith("ort_pid="));
    if (has) return;
    let id = "";
    try {
      id = localStorage.getItem("ort_pid") ?? "";
    } catch {
      /* ignore */
    }
    if (!/^[a-zA-Z0-9-]{16,64}$/.test(id)) {
      id = crypto.randomUUID();
      try {
        localStorage.setItem("ort_pid", id);
      } catch {
        /* ignore */
      }
    }
    document.cookie = `ort_pid=${id}; path=/; max-age=${60 * 60 * 24 * 730}; samesite=lax`;
  }, []);
  return null;
}
