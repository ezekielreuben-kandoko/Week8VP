import { Kelas, Mahasiswa, MataKuliah } from '@prisma/client';
import { MahasiswaResponse, toMahasiswaResponse } from './mahasiswa.response';

export interface MataKuliahResponse {
    id: number;
    nama: string;
    kode: string;
    namaDosen: string;
    imageUrl: string | null;
}

export interface MataKuliahWithMahasiswaResponse extends MataKuliahResponse {
    mahasiswa: MahasiswaResponse[];
}

export interface MataKuliahKelasResponse {
    id: number;
    nama: string;
    kode: string;
    kelas: {
        id: number;
        tanggalKelas: string;
        jamKelas: string;
        mahasiswa: MahasiswaResponse;
    }[];
}

type KelasWithMahasiswa = Kelas & { mahasiswa: Mahasiswa };
export type MataKuliahWithKelas = MataKuliah & { kelas: KelasWithMahasiswa[] };

export function toMataKuliahResponse(matakuliah: MataKuliah): MataKuliahResponse {
    return {
        id: matakuliah.id,
        nama: matakuliah.nama,
        kode: matakuliah.kode,
        namaDosen: matakuliah.namaDosen,
        imageUrl: matakuliah.imageUrl,
    };
}

// Satu mahasiswa bisa punya banyak baris kelas (beda tanggal),
// jadi dibuat unik dulu supaya tampil satu kali per mata kuliah.
export function toMataKuliahWithMahasiswaResponse(matakuliah: MataKuliahWithKelas): MataKuliahWithMahasiswaResponse {
    const unik = new Map<number, Mahasiswa>();
    for (const kelas of matakuliah.kelas) {
        unik.set(kelas.mahasiswa.id, kelas.mahasiswa);
    }
    return {
        ...toMataKuliahResponse(matakuliah),
        mahasiswa: Array.from(unik.values()).map(toMahasiswaResponse),
    };
}

export function toMataKuliahKelasResponse(matakuliah: MataKuliahWithKelas): MataKuliahKelasResponse {
    return {
        id: matakuliah.id,
        nama: matakuliah.nama,
        kode: matakuliah.kode,
        kelas: matakuliah.kelas.map(function toKelas(kelas) {
            return {
                id: kelas.id,
                tanggalKelas: kelas.tanggalKelas.toISOString().slice(0, 10),
                jamKelas: kelas.jamKelas,
                mahasiswa: toMahasiswaResponse(kelas.mahasiswa),
            };
        }),
    };
}