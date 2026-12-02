import { Kelas } from '@prisma/client';

export interface KelasResponse {
    id: number;
    matakuliahId: number;
    mahasiswaId: number;
    tanggalKelas: string;
    jamKelas: string;
}

// tanggalKelas dikirim sebagai teks YYYY-MM-DD
export function toKelasResponse(kelas: Kelas): KelasResponse {
    return {
        id: kelas.id,
        matakuliahId: kelas.matakuliahId,
        mahasiswaId: kelas.mahasiswaId,
        tanggalKelas: kelas.tanggalKelas.toISOString().slice(0, 10),
        jamKelas: kelas.jamKelas,
    };
}