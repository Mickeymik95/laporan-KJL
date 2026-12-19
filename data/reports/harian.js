export const harian = {
  id: "harian",

  name: "LAPORAN BIASA",

  fields: [
    {
      name: "tambahan",
      label: "LAPORAN TAMBAHAN",
      type: "textarea",
      rows: 8,
      placeholder: "Tambahan akan masuk di no. 4 dalam laporan, Enter akan masuk di no. 5 & seterusnya\n\n1. Lapor kawalan dan pemantauan di platform.\n2. Pergerakan penumpang keluar masuk tren lancar.\n3. Perkhidmatan tren beroperasi seperti biasa.\n4. (Laporan tambahan anda di sini).",
    },
  ],

  build({
    anggota,
    station,
    tarikh,
    masa,
    tambahan,
    sg,
  }) {
    const laporanAsas = [
      `1. Lapor kawalan dan pemantauan di platform stesen *${station}* (KJL).`,
      "2. Pergerakan penumpang keluar masuk tren lancar.",
      "3. Perkhidmatan tren beroperasi seperti biasa.",
    ];

    // Jika ada laporan tambahan
    if (tambahan && tambahan.trim()) {
      const tambahanList = tambahan
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item !== "");

      tambahanList.forEach((item) => {
        laporanAsas.push(
          `${laporanAsas.length + 1}. ${item}`
        );
      });
    }

    return `*Assalamualaikum wbt & Salam Sejahtera YDH Tuan,*

Laporan penugasan anggota bertugas Aliran Kelana Jaya Jabatan Sekuriti.

TARIKH : ${tarikh}
MASA : ${masa}
TUGASAN : KAWALAN DAN PEMANTAUAN DI PLATFORM 1,2
LOKASI : STESEN LRT *${station}* (KJL)

${laporanAsas.join("\n")}

ANGGOTA BERTUGAS :
*${anggota}*
${sg?.trim() ? `
SECURITY GUARD :
*${sg.trim()}*
` : ""}
*#TERUSKAN PERKARA BAIK*`;
  },
};