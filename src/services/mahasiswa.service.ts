import { prisma } from '../prisma';
import type { z } from 'zod';
import type { kelas, mahasiswa, updateMahasiswa } from '../validations/mahasiswa.validation';

export const mahasiswaService = {
    list() {
        return prisma.mahasiswa.findMany({ orderBy: [{ nim: 'asc' }, { id: 'asc' }] });
    },
    create(data: z.infer<typeof mahasiswa>) {
        return prisma.mahasiswa.create({ data });
    },
    // PATCH: ubah sebagian field
    update(id: number, data: z.infer<typeof updateMahasiswa>) {
        return prisma.mahasiswa.update({ where: { id }, data });
    },
    // PUT: ganti seluruh data (semua field wajib)
    replace(id: number, data: z.infer<typeof mahasiswa>) {
        return prisma.mahasiswa.update({ where: { id }, data });
    },
    remove(id: number) {
        return prisma.mahasiswa.delete({ where: { id } });
    },
    addToKelas(mahasiswaId: number, data: z.infer<typeof kelas>) {
        return prisma.kelas.create({
            data: {
                mahasiswaId,
                matakuliahId: data.matakuliahId,
                tanggalKelas: new Date(data.tanggalKelas),
                jamKelas: data.jamKelas,
            },
        });
    },
};