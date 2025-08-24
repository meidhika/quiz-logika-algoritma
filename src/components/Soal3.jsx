import { useState } from "react";

export default function Soal3() {
  const [jam, setJam] = useState("");

  // hasil langsung dihitung dari input jam
  const menit = jam !== "" && !isNaN(jam) ? Number(jam) * 60 : null;

  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4 text-center">
        Konversi Jam ke Menit
      </h1>

      <label className="block mb-3">
        Masukkan Jam:
        <input
          type="number"
          value={jam}
          onChange={(e) => setJam(e.target.value)}
          className="border p-2 w-full rounded mt-1"
          placeholder="contoh: 2"
        />
      </label>

      {menit !== null && (
        <h3 className="mt-4 text-lg font-semibold text-center">
          {jam} jam = {menit} menit
        </h3>
      )}
    </div>
  );
}
