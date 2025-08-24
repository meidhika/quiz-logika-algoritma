import { useState } from "react";

export default function Soal4() {
  const [detik, setDetik] = useState("");
  const [hasil, setHasil] = useState(null);

  const konversi = (value) => {
    if (!value || isNaN(value)) {
      setHasil(null);
      return;
    }

    let totalDetik = Number(value);

    let hari = Math.floor(totalDetik / 86400);
    let sisaHari = totalDetik % 86400;

    let jam = Math.floor(sisaHari / 3600);
    let sisaJam = sisaHari % 3600;

    let menit = Math.floor(sisaJam / 60);
    let detikSisa = sisaJam % 60;

    setHasil({ hari, jam, menit, detik: detikSisa });
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4 text-center">
        Konversi Detik ke Hari, Jam, Menit, Detik
      </h1>

      <label className="block mb-3">
        Masukkan Detik:
        <input
          type="number"
          value={detik}
          onChange={(e) => {
            setDetik(e.target.value);
            konversi(e.target.value);
          }}
          className="border p-2 w-full rounded mt-1"
          placeholder="contoh: 189005"
        />
      </label>

      {hasil && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Hasil Konversi:</h3>
          <p>{detik} detik =</p>
          <p>
            {hasil.hari} Hari, {hasil.jam} Jam, {hasil.menit} Menit,{" "}
            {hasil.detik} Detik
          </p>

          <h3 className="text-lg font-semibold mt-4 mb-2">
            Cara Penghitungan:
          </h3>
          <ul className="list-disc ml-6 text-sm">
            <li>Hari = detik ÷ 86400</li>
            <li>Jam = (sisa detik setelah hari) ÷ 3600</li>
            <li>Menit = (sisa detik setelah jam) ÷ 60</li>
            <li>Detik = sisa detik setelah menit</li>
          </ul>
        </div>
      )}
    </div>
  );
}
