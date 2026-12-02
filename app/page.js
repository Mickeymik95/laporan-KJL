"use client";

import { useEffect, useState } from "react";
import { zones } from "../data/zones";
import { stationShortNames } from "../data/zones";
import { reports } from "../data/reports";
import Form from "../components/reports/Form";
export const dynamic = "force-dynamic";

export default function Home() {
  const [anggota, setAnggota] = useState("");
  const [sg, setSg] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedStation, setSelectedStation] = useState("");
  const [selectedReport, setSelectedReport] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [savedData, setSavedData] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const storageKey = "laporanKJL";

  /* ==============================
     DATA ZON
  ============================== */

  const zoneData = zones.find(
    (zone) => zone.id === selectedZone
  );

  const stations = zoneData?.stations || [];

  /* ==============================
     DATA LAPORAN
  ============================== */

  const reportData = reports.find(
    (report) => report.id === selectedReport
  );

  /* ==============================
     BACA LOCAL STORAGE
  ============================== */

useEffect(() => {
  const saved = localStorage.getItem(storageKey);

  if (saved) {
    try {
      const data = JSON.parse(saved);

      setAnggota(data.anggota || "");
      setSg(data.sg || "");
      setSelectedZone(data.selectedZone || "");
      setSelectedStation(data.selectedStation || "");
      setSelectedReport(data.selectedReport || "");
      setSavedData(data.savedData || null);
    } catch (error) {
      console.error(
        "Gagal membaca localStorage:",
        error
      );
    }
  }

  setIsLoaded(true);
}, []);
  /* ==============================
     AUTO SIMPAN LOCAL STORAGE
  ============================== */

useEffect(() => {
  if (!isLoaded) return;

  const data = {
    anggota,
    sg,
    selectedZone,
    selectedStation,
    selectedReport,
    savedData,
  };

  localStorage.setItem(
    storageKey,
    JSON.stringify(data)
  );
}, [
  isLoaded,
  anggota,
  sg,
  selectedZone,
  selectedStation,
  selectedReport,
  savedData,
]);
  /* ==============================
     SIMPAN FORM
  ============================== */

  function handleSave(data) {
    setSavedData(data);
    setEditOpen(false);
  }

async function handleCopy() {
  if (!anggota.trim()) {
    alert("⚠️ Sila masukkan JAWATAN & NAMA");
    return;
  }
  if (!selectedZone) {
    alert("⚠️ Sila pilih ZON.");
    return;
  }

  if (!selectedStation) {
    alert("⚠️ Sila pilih STESEN.");
    return;
  }

  if (!selectedReport) {
    alert("⚠️ Sila pilih JENIS LAPORAN.");
    return;
  }

  if (!reportData) {
    alert("⚠️ Data laporan tidak dijumpai.");
    return;
  }

  const now = new Date();

  const tarikh = now.toLocaleDateString("en-GB");

  const masa =
    String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    " HRS";

  // =========================================
  // SEDIAKAN DATA FORM
  // =========================================

  const formData = {
    ...(savedData || {}),
  };

  // =========================================
  // MASUKKAN DEFAULT VALUE JIKA KOSONG
  // =========================================

  (reportData.fields || []).forEach((field) => {
    const value = formData[field.name];

    if (
      value === undefined ||
      value === null ||
      value === ""
    ) {
      if (field.defaultValue !== undefined) {
        formData[field.name] = field.defaultValue;
      } else if (field.type === "checkbox") {
        formData[field.name] = [];
      } else {
        formData[field.name] = "";
      }
    }
  });

  // =========================================
  // BINA LAPORAN
  // =========================================

  const laporan = reportData.build({
    anggota,
    sg,
    station: selectedStation,
    tarikh,
    masa,
    ...formData,
  });

  try {
    await navigator.clipboard.writeText(laporan);

    const whatsappUrl =
      "https://wa.me/?text=" +
      encodeURIComponent(laporan);

    window.open(whatsappUrl, "_blank");
  } catch (error) {
    console.error(error);

    alert("❌ Gagal copy laporan");
  }
}

function handleEdit() {
  console.log("REPORT:", reportData);
  console.log("SAVED DATA:", savedData);

  if (!anggota.trim()) {
    alert("⚠️ Sila masukkan NAMA ANGGOTA.");
    return;
  }
  if (!selectedZone) {
    alert("⚠️ Sila pilih ZON.");
    return;
  }

  if (!selectedStation) {
    alert("⚠️ Sila pilih STESEN.");
    return;
  }

  if (!selectedReport) {
    alert("⚠️ Sila pilih JENIS LAPORAN.");
    return;
  }

  if (!reportData) {
    alert("⚠️ Data laporan tidak dijumpai.");
    return;
  }

  setEditOpen(true);
}
  /* ==============================
     RESET
  ============================== */

  function handleReset() {
    setSelectedReport("");
    setSavedData(null);
    setEditOpen(false);
    setAnggota("");
    localStorage.removeItem(storageKey);

    alert("♻️ SEMUA DATA TELAH DI RESET KECUALI ZON & STESEN ❗");
  }

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-md flex-col justify-center bg-slate-950 px-4 py-6 text-white">

      {/* HEADER */}
      <section className="relative overflow-hidden rounded-2xl bg- p-3 shadow-[0_0_22px_rgba(59,130,246,0.15)]">
        {/* GLOW */}
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative">
          {/* TAJUK */}
          <div className="relative">
            <h1 className="text-center text-lg font-black tracking-wide text-blue-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
              📰 FORMAT LAPORAN 👮
            </h1>
          </div>

          {/* SUBTAJUK */}
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="h-px w-7 bg-blue-500/40" />
            <p className="text-[10px] font-bold tracking-[0.12em] text-slate-400">
              🚆 KELANA JAYA LINE 🚉
            </p>
            <span className="h-px w-7 bg-blue-500/40" />
          </div>

          {/* SELAWAT BERCAHAYA & BERGERAK */}
                  {/* SELAWAT BERCAHAYA & BERSAMBUNG */}
          <div className="mt-1 overflow-hidden rounded-xl py-1.5">
          <div className="flex w-max animate-selawat-sambung hover:[animation-play-state:paused]">

  {/* Kumpulan 1 */}
  <div dir="ltr" className="flex shrink-0 items-center">
    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Tren seterusnya akan tiba dalam 16 minit.
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Next train within 17 minute(s)
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Tren 4 koc ke GOMBAK
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Selamat datang ke Kelana Jaya line
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>
  </div>

  {/* Kumpulan 2 - Duplikat penuh */}
  <div dir="ltr" aria-hidden="true" className="flex shrink-0 items-center">
    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Tren seterusnya akan tiba dalam 16 minit.
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Next train within 17 minute(s)
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Tren 4 koc ke GOMBAK
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>

    <span className="glow-red px-2 text-lg font-bold leading-relaxed">
      Selamat datang ke Kelana Jaya line
    </span>

    <span className="px-1 text-lg font-bold leading-relaxed">
      🚇
    </span>
  </div>

</div>

        </div>
      </section>


      {/* PILIHAN */}

      <section className="mt-4 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-[0_0_16px_rgba(15,23,42,0.5)]">

{/* NAMA ANGGOTA */}
  <div >

    <label className="mb-2 block text-xs font-black tracking-wide text-blue-300">
    ANGGOTA PB
    </label>

    <div className="relative">

      <textarea
  value={anggota}
  onChange={(e) => setAnggota(e.target.value.toUpperCase())}
  placeholder="ENTER JIKA ANGGOTA LEBIH DARI 1"
  rows={1}
  className="relative min-h-[50px] w-full resize-none rounded-xl border border-blue-500/30 bg-slate-900 px-3 py-3 text-sm font-bold leading-6 text-white outline-none placeholder:text-slate-600 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
/>

    </div>

  </div>
{/* NAMA SG */}
  <div >

    <label className="mb-2 block text-xs font-black tracking-wide text-blue-300">
  SECURITY GUARD (SEMENTARA)
    </label>

    <div className="relative">

      <textarea
  value={sg}
  onChange={(e) => setSg(e.target.value.toUpperCase())}
  placeholder="BIARKAN KOSONG JIKA TIADA SG"
  rows={1}
  className="relative min-h-[50px] w-full resize-none rounded-xl border border-blue-500/30 bg-slate-900 px-3 py-3 text-sm font-bold leading-6 text-white outline-none placeholder:text-slate-600 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
/>

    </div>

  </div>
        {/* ZON */}

        <label className="mb-2 block text-xs font-black tracking-wide text-blue-300">
          ZON ALIRAN
        </label>

        <select
          value={selectedZone}
          onChange={(e) => {
  setSelectedZone(e.target.value);
  setSelectedStation("");
  setEditOpen(false);
}}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm font-bold text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
        >
          <option value="">
            PILIH ZON
          </option>

          {zones.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {zone.name}
            </option>
          ))}
        </select>

        {/* STESEN */}

        <label className="mb-2 mt-4 block text-xs font-black tracking-wide text-blue-300">
          STESEN HARI INI
        </label>

        <select
          value={selectedStation}
          onChange={(e) => {
  setSelectedStation(e.target.value);
  setEditOpen(false);
}}
          disabled={!selectedZone}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-sm font-bold text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <option value="">
            PILIH STESEN
          </option>

          {stations.map((station) => (
            <option key={station} value={station}>
              {station}
            </option>
          ))}
        </select>

        {/* JENIS LAPORAN */}

        <label className="mb-2 mt-4 block text-xs font-black tracking-wide text-blue-300">
          JENIS LAPORAN
        </label>

        <select
  value={selectedReport}
  onChange={(e) => {
    setSelectedReport(e.target.value);
    setSavedData(null);
    setEditOpen(false);
  }}
  disabled={!selectedStation}
  className="w-full rounded-xl border border-cyan-400/50 bg-slate-800 p-3 text-sm font-bold text-cyan-200 outline-none transition shadow-[0_0_10px_rgba(34,211,238,0.10)] focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30 disabled:cursor-not-allowed disabled:opacity-40"
>
  <option value="">
    PILIH LAPORAN
  </option>

  {reports.map((report) => (
    <option
      key={report.id}
      value={report.id}
    >
      {report.name}
    </option>
  ))}
</select>

      </section>

      {/* BUTANG */}

      <section className="mt-4 rounded-2xl border border-blue-500/20 bg-slate-900 p-4 shadow-[0_0_16px_rgba(59,130,246,0.08)]">
        <label className="mb-2 ml-1 block animate-[pulse_1s_ease-in-out_infinite] text-[9px] font-black tracking-wide text-red-500">
  TEKAN EDIT UNTUK BUTIRAN LAPORAN
</label>
        <div className="flex gap-3">


          {/* EDIT */}

          <button
            type="button"
            onClick={handleEdit}
            className="flex-1 rounded-xl border border-blue-400/30 bg-blue-600 p-3 text-xs font-black text-white shadow-[0_0_12px_rgba(59,130,246,0.20)] transition hover:bg-blue-500 active:scale-95"
          >
            ✏️ EDIT
          </button>

          {/* SEND COPY */}

          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 rounded-xl border border-green-400/30 bg-green-600 p-3 text-xs font-black text-white shadow-[0_0_12px_rgba(34,197,94,0.20)] transition hover:bg-green-500 active:scale-95"
          >
            📋 WHATSAPP
          </button>

        </div>

      </section>

      {/* FOOTER */}

<footer className="mt-2 pb-2 pt-1 text-center">

  <p className="text-[9px] font-black tracking-wide text-slate-200">
    CREATED BY NAZMI_MIK
  </p>

  <p className="mt-1 text-[8px] text-slate-1000">
    © 2026 SISTEM LAPORAN. ALL RIGHTS RESERVED.
  </p>

</footer>


      {/* FLOATING EDIT MODAL */}

      {editOpen && reportData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md">

          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-blue-500/30 bg-slate-950 p-4 shadow-[0_0_35px_rgba(59,130,246,0.30)]">

            <Form
  report={reportData}
  station={selectedStation}
  anggota={anggota}
  sg={sg}
  savedData={savedData}
  onClose={() => setEditOpen(false)}
  onSave={handleSave}
/>
          </div>

        </div>
      )}

    </main>
  );
}