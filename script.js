const WA_NUMBER = "6280000000000"; // nomor contoh, bukan nomor asli

const form = document.getElementById("daftarForm");

function setError(fieldName, show) {
  const el = form.querySelector(`[data-field="${fieldName}"]`);
  el.classList.toggle("invalid", show);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = form.nama.value.trim();
  const orangtua = form.orangtua.value.trim();
  const hp = form.hp.value.trim();
  const program = form.program.value;
  const catatan = form.catatan.value.trim();

  const hpDigits = hp.replace(/\D/g, "");
  const hpValid = hpDigits.length >= 10 && hpDigits.length <= 15;

  setError("nama", !nama);
  setError("orangtua", !orangtua);
  setError("hp", !hpValid);
  setError("program", !program);

  if (!nama || !orangtua || !hpValid || !program) return;

  const lines = [
    "Halo, saya mau daftar/pesan les di Bimbel Contoh Cerdas (DEMO).",
    `Nama Siswa: ${nama}`,
    `Nama Orang Tua/Wali: ${orangtua}`,
    `No. WhatsApp: ${hp}`,
    `Program: ${program}`,
  ];
  if (catatan) lines.push(`Catatan: ${catatan}`);

  const text = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
});
