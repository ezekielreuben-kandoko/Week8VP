import { prisma } from '../prisma';
import type { z } from 'zod';
import type { matakuliah, updateMataKuliah } from '../validations/matakuliah.validation';

export const mataKuliahService = {
    list() {
        return prisma.mataKuliah.findMany({
            orderBy: [{ kode: 'asc' }, { id: 'asc' }],
            include: { kelas: { include: { mahasiswa: true } } },
        });
    },
    // Daftar kelas (tanggal dan jam) milik satu mata kuliah
    listKelas(id: number) {
        return prisma.mataKuliah.findUnique({
            where: { id },
            include: {
                kelas: {
                    include: { mahasiswa: true },
                    orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }, { id: 'asc' }],
                },
            },
        });
    },
    create(data: z.infer<typeof matakuliah>) {
        return prisma.mataKuliah.create({ data });
    },
    // PATCH: ubah sebagian field
    update(id: number, data: z.infer<typeof updateMataKuliah>) {
        return prisma.mataKuliah.update({ where: { id }, data });
    },
    // PUT: ganti seluruh data (imageUrl yang tidak dikirim menjadi null)
    replace(id: number, data: z.infer<typeof matakuliah>) {
        return prisma.mataKuliah.update({ where: { id }, data: { ...data, imageUrl: data.imageUrl ?? null } });
    },
    remove(id: number) {
        return prisma.mataKuliah.delete({ where: { id } });
    },
};