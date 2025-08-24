import { useState } from "react";

export default function Soal1() {
  const [saldoAwal, setSaldoAwal] = useState(12500000);
  const [saldoMinimal, setSaldoMinimal] = useState(5000000);
  const [bunga, setBunga] = useState(1.5); // persen
  const [tanggalAwal, setTanggalAwal] = useState("2024-02-01");
  const [tanggalAkhir, setTanggalAkhir] = useState("2024-08-01");
  const [hasil, setHasil] = useState([]);

  const hitungSelisihBulan = (awal, akhir) => {
    const tAwal = new Date(awal);
    const tAkhir = new Date(akhir);
    return (
      (tAkhir.getFullYear() - tAwal.getFullYear()) * 12 +
      (tAkhir.getMonth() - tAwal.getMonth()) +
      1
    );
  };

  const hitungSaldo = () => {
    let saldo = Number(saldoAwal);
    let detail = [];

    const jumlahBulan = hitungSelisihBulan(tanggalAwal, tanggalAkhir);
    let tAwal = new Date(tanggalAwal);

    if (saldoAwal >= saldoMinimal) {
      for (let i = 0; i < jumlahBulan; i++) {
        let saldoSebelum = saldo; // simpan saldo awal bulan ini
        let bungaBulan = Math.round(saldo * (bunga / 100));
        saldo += bungaBulan; // update saldo setelah bunga

        let tanggal = new Date(
          tAwal.getFullYear(),
          tAwal.getMonth() + i,
          1
        ).toLocaleDateString("id-ID", {
          month: "long",
          year: "numeric",
        });

        detail.push({
          bulan: tanggal,
          saldoAwal: saldoSebelum,
          bunga: bungaBulan,
          saldoAkhir: saldo,
        });
      }
    } else {
      detail.push({
        bulan: "-",
        saldoAwal: saldo,
        bunga: 0,
        saldoAkhir: saldo,
        note: "Saldo tidak memenuhi syarat bunga",
      });
    }
    setHasil(detail);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-8 w-full">
      <h1 className="text-2xl font-bold mb-6 text-center ">
        Simulasi Tabungan Ibu Aminah
      </h1>

      <div className="grid gap-4">
        <label className="flex flex-col">
          Saldo Awal:
          <input
            type="number"
            value={saldoAwal}
            onChange={(e) => setSaldoAwal(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Saldo Minimal:
          <input
            type="number"
            value={saldoMinimal}
            onChange={(e) => setSaldoMinimal(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Bunga (% per bulan):
          <input
            type="number"
            value={bunga}
            onChange={(e) => setBunga(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Tanggal Awal:
          <input
            type="date"
            value={tanggalAwal}
            onChange={(e) => setTanggalAwal(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <label className="flex flex-col">
          Tanggal Akhir:
          <input
            type="date"
            value={tanggalAkhir}
            onChange={(e) => setTanggalAkhir(e.target.value)}
            className="border p-2 rounded"
          />
        </label>

        <button
          onClick={hitungSaldo}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Hitung
        </button>
      </div>

      {/* Output */}
      {hasil.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Hasil Simulasi:</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-3 py-2">Bulan</th>
                  <th className="border px-3 py-2">Saldo Awal</th>
                  <th className="border px-3 py-2">Bunga</th>
                  <th className="border px-3 py-2">Saldo Akhir</th>
                </tr>
              </thead>
              <tbody>
                {hasil.map((item, idx) => (
                  <tr key={idx}>
                    <td className="border px-3 py-2">{item.bulan}</td>
                    <td className="border px-3 py-2">
                      Rp {item.saldoAwal.toLocaleString("id-ID")}
                    </td>
                    <td className="border px-3 py-2">
                      Rp {item.bunga.toLocaleString("id-ID")}
                    </td>
                    <td className="border px-3 py-2 font-semibold">
                      Rp {item.saldoAkhir.toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
