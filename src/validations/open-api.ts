import { z } from 'zod';
import { createDocument } from 'zod-openapi';
import { kelas, mahasiswa, updateMahasiswa } from './mahasiswa.validation';
import { matakuliah, updateMataKuliah } from './matakuliah.validation';

// ---------- Bentuk response (sama dengan interface di src/models) ----------
const errorResponse = z.object({
    error: z.string(),
}).meta({ id: 'ErrorResponse' });

const mahasiswaResponse = z.object({
    id: z.int(),
    nama: z.string(),
    nim: z.string(),
}).meta({ id: 'Mahasiswa' });

const mataKuliahResponse = z.object({
    id: z.int(),
    nama: z.string(),
    kode: z.string(),
    namaDosen: z.string(),
    imageUrl: z.string().nullable(),
}).meta({ id: 'MataKuliah' });

const mataKuliahWithMahasiswaResponse = mataKuliahResponse.extend({
    mahasiswa: z.array(mahasiswaResponse),
}).meta({ id: 'MataKuliahWithMahasiswa' });

const kelasResponse = z.object({
    id: z.int(),
    matakuliahId: z.int(),
    mahasiswaId: z.int(),
    tanggalKelas: z.iso.date(),
    jamKelas: z.string(),
}).meta({ id: 'Kelas' });

const mataKuliahKelasResponse = z.object({
    id: z.int(),
    nama: z.string(),
    kode: z.string(),
    kelas: z.array(z.object({
        id: z.int(),
        tanggalKelas: z.iso.date(),
        jamKelas: z.string(),
        mahasiswa: mahasiswaResponse,
    })),
}).meta({ id: 'MataKuliahKelas' });

// ---------- Helper ----------
function json(schema: z.ZodType, description: string) {
    return {
        description,
        content: { 'application/json': { schema } },
    };
}

function error(description: string) {
    return json(errorResponse, description);
}

function body(schema: z.ZodType) {
    return {
        required: true,
        content: { 'application/json': { schema } },
    };
}

const idParam = z.object({
    id: z.int().positive().meta({ description: 'ID (angka)' }),
});

const invalidId = error('Input tidak valid atau ID bukan angka positif');
const mahasiswaNotFound = error('Mahasiswa tidak ditemukan');
const mataKuliahNotFound = error('Mata kuliah tidak ditemukan');

// ---------- Dokumen OpenAPI ----------
export const openAPIDocument = createDocument({
    openapi: '3.1.0',
    info: {
        title: 'Akademik API',
        version: '1.0.0',
        description: 'API untuk mengelola Mata Kuliah dan Mahasiswa (many-to-many lewat tabel kelas)',
    },
    tags: [{ name: 'Mata Kuliah' }, { name: 'Mahasiswa' }],
    paths: {
        '/matakuliah': {
            get: {
                tags: ['Mata Kuliah'],
                summary: 'Semua mata kuliah beserta mahasiswanya (tiap mahasiswa tampil satu kali)',
                responses: {
                    200: json(z.array(mataKuliahWithMahasiswaResponse), 'Daftar mata kuliah'),
                },
            },
            post: {
                tags: ['Mata Kuliah'],
                summary: 'Buat mata kuliah baru',
                requestBody: body(matakuliah),
                responses: {
                    201: json(mataKuliahResponse, 'Mata kuliah dibuat'),
                    400: invalidId,
                    409: error('Kode sudah dipakai'),
                },
            },
        },
        '/matakuliah/{id}/kelas': {
            get: {
                tags: ['Mata Kuliah'],
                summary: 'Daftar kelas (tanggal dan jam) berdasarkan ID mata kuliah',
                requestParams: { path: idParam },
                responses: {
                    200: json(mataKuliahKelasResponse, 'Daftar kelas'),
                    400: invalidId,
                    404: mataKuliahNotFound,
                },
            },
        },
        '/matakuliah/{id}': {
            put: {
                tags: ['Mata Kuliah'],
                summary: 'Ganti seluruh data mata kuliah berdasarkan ID (semua field wajib)',
                requestParams: { path: idParam },
                requestBody: body(matakuliah),
                responses: {
                    200: json(mataKuliahResponse, 'Mata kuliah diganti'),
                    400: invalidId,
                    404: mataKuliahNotFound,
                    409: error('Kode sudah dipakai'),
                },
            },
            patch: {
                tags: ['Mata Kuliah'],
                summary: 'Ubah sebagian data mata kuliah berdasarkan ID',
                requestParams: { path: idParam },
                requestBody: body(updateMataKuliah),
                responses: {
                    200: json(mataKuliahResponse, 'Mata kuliah diubah'),
                    400: invalidId,
                    404: mataKuliahNotFound,
                    409: error('Kode sudah dipakai'),
                },
            },
            delete: {
                tags: ['Mata Kuliah'],
                summary: 'Hapus mata kuliah berdasarkan ID',
                requestParams: { path: idParam },
                responses: {
                    204: { description: 'Mata kuliah dihapus' },
                    400: invalidId,
                    404: mataKuliahNotFound,
                },
            },
        },
        '/mahasiswa': {
            get: {
                tags: ['Mahasiswa'],
                summary: 'Semua mahasiswa',
                responses: {
                    200: json(z.array(mahasiswaResponse), 'Daftar mahasiswa'),
                },
            },
            post: {
                tags: ['Mahasiswa'],
                summary: 'Buat mahasiswa baru',
                requestBody: body(mahasiswa),
                responses: {
                    201: json(mahasiswaResponse, 'Mahasiswa dibuat'),
                    400: invalidId,
                    409: error('NIM sudah dipakai'),
                },
            },
        },
        '/mahasiswa/{id}': {
            put: {
                tags: ['Mahasiswa'],
                summary: 'Ganti seluruh data mahasiswa berdasarkan ID (semua field wajib)',
                requestParams: { path: idParam },
                requestBody: body(mahasiswa),
                responses: {
                    200: json(mahasiswaResponse, 'Mahasiswa diganti'),
                    400: invalidId,
                    404: mahasiswaNotFound,
                    409: error('NIM sudah dipakai'),
                },
            },
            patch: {
                tags: ['Mahasiswa'],
                summary: 'Ubah sebagian data mahasiswa berdasarkan ID',
                requestParams: { path: idParam },
                requestBody: body(updateMahasiswa),
                responses: {
                    200: json(mahasiswaResponse, 'Mahasiswa diubah'),
                    400: invalidId,
                    404: mahasiswaNotFound,
                    409: error('NIM sudah dipakai'),
                },
            },
            delete: {
                tags: ['Mahasiswa'],
                summary: 'Hapus mahasiswa berdasarkan ID',
                requestParams: { path: idParam },
                responses: {
                    204: { description: 'Mahasiswa dihapus' },
                    400: invalidId,
                    404: mahasiswaNotFound,
                },
            },
        },
        '/mahasiswa/{id}/kelas': {
            post: {
                tags: ['Mahasiswa'],
                summary: 'Tambahkan mahasiswa ke mata kuliah beserta tanggal dan jam kelas',
                requestParams: { path: idParam },
                requestBody: body(kelas),
                responses: {
                    201: json(kelasResponse, 'Mahasiswa ditambahkan ke kelas'),
                    400: invalidId,
                    404: error('Mahasiswa atau mata kuliah tidak ditemukan'),
                },
            },
        },
    },
});