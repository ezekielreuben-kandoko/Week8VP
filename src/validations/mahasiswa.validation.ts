import { z } from 'zod';

export const mahasiswa = z.object({
    nama: z.string().trim().min(1),
    nim: z.string().trim().min(1),
}).strict();
export const updateMahasiswa = mahasiswa.partial().refine(function hasFields(input) {
    return Object.keys(input).length > 0;
}, 'At least one field is required');

// Body untuk menambahkan mahasiswa ke mata kuliah (+ tanggal dan jam kelas)
export const kelas = z.object({
    matakuliahId: z.number().int().positive(),
    tanggalKelas: z.iso.date(),
    jamKelas: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'jamKelas must be HH:mm'),
}).strict();

export const emptyBody = z.object({}).strict().optional();