import { useState } from "react";

import chefImg from "../assets/chef.png";
import nasiGorengImg from "../assets/nasigoreng.jpg";
import nasiUdukImg from "../assets/nasiuduk.jpeg";
import tehPanasImg from "../assets/tehpanas.jpeg";
import jerukPanasImg from "../assets/jerukpanas.jpeg";
import nasiPadangImg from "../assets/nasipadang.jpeg";
import sotoAyamImg from "../assets/sotoayam.webp";
import esCincauImg from "../assets/escincau.webp";
import esBajigurImg from "../assets/esbajigur.jpeg";

export default function Soal2() {
  const [menu, setMenu] = useState("");
  const [kategori, setKategori] = useState("");
  const [jenis, setJenis] = useState("");

  // mapping data (gambar + harga)
  const menuData = {
    Sarapan: {
      Makanan: [
        { nama: "Nasi Goreng", harga: 50000, img: nasiGorengImg },
        { nama: "Nasi Uduk", harga: 35000, img: nasiUdukImg },
      ],
      Minuman: [
        { nama: "Teh Panas", harga: 15000, img: tehPanasImg },
        { nama: "Jeruk Panas", harga: 25000, img: jerukPanasImg },
      ],
    },
    "Makan Siang": {
      Makanan: [
        { nama: "Nasi Padang", harga: 55000, img: nasiPadangImg },
        { nama: "Soto Ayam", harga: 45000, img: sotoAyamImg },
      ],
      Minuman: [
        { nama: "Es Cincau", harga: 30000, img: esCincauImg },
        { nama: "Es Bajigur", harga: 37000, img: esBajigurImg },
      ],
    },
  };

  // Ambil kategori sesuai menu
  const getKategori = () => {
    if (menu) return Object.keys(menuData[menu]);
    return [];
  };

  // Ambil jenis sesuai menu + kategori
  const getJenis = () => {
    if (menu && kategori) return menuData[menu][kategori];
    return [];
  };

  // Cari data jenis terpilih
  const selectedJenis =
    jenis && menu && kategori
      ? menuData[menu][kategori].find((item) => item.nama === jenis)
      : null;

  // Pesan di bawah chef
  const getPesan = () => {
    if (!menu) return "Silahkan pilih menu";
    if (menu && !kategori)
      return `Anda memilih menu ${menu}, silahkan pilih kategori`;
    if (menu && kategori && !jenis)
      return `Yuk pilih ${kategori.toLowerCase()}-nya apa`;
    if (selectedJenis)
      return `Anda memilih ${
        selectedJenis.nama
      }, harganya Rp ${selectedJenis.harga.toLocaleString("id-ID")}`;
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full">
      <div className="flex flex-row items-center justify-center text-center gap-6 mb-4">
        {/* Gambar Chef */}
        <div className="flex flex-col items-center">
          <img src={chefImg} alt="Chef" className="w-75 h-75" />
        </div>

        {selectedJenis && (
          <div className="flex flex-col items-center ">
            <img
              src={selectedJenis.img}
              alt={selectedJenis.nama}
              className="w-75 h-75  rounded-xl"
            />
          </div>
        )}
      </div>
      <p className="text-lg font-semibold text-center mb-6">{getPesan()}</p>

      <label className="block mb-3">
        Menu:
        <select
          value={menu}
          onChange={(e) => {
            setMenu(e.target.value);
            setKategori("");
            setJenis("");
          }}
          className="border p-2 w-full rounded mt-1"
        >
          <option value="">-- Pilih Menu --</option>
          <option value="Sarapan">Sarapan</option>
          <option value="Makan Siang">Makan Siang</option>
        </select>
      </label>

      {/* Pilih Kategori */}
      {menu && (
        <label className="block mb-3">
          Kategori:
          <select
            value={kategori}
            onChange={(e) => {
              setKategori(e.target.value);
              setJenis("");
            }}
            className="border p-2 w-full rounded mt-1"
          >
            <option value="">-- Pilih Kategori --</option>
            {getKategori().map((k, i) => (
              <option key={i} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
      )}

      {/* Pilih Jenis */}
      {kategori && (
        <label className="block mb-3">
          Jenis:
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            className="border p-2 w-full rounded mt-1"
          >
            <option value="">-- Pilih Jenis --</option>
            {getJenis().map((j, i) => (
              <option key={i} value={j.nama}>
                {j.nama}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
