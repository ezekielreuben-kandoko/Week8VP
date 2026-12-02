import 'dotenv/config';
// @ts-ignore
import { prisma } from '../src/prisma';

async function main() {
    const webprog = await prisma.mataKuliah.create({
        data: { nama: 'Web Programming', kode: 'IMT001', namaDosen: 'Bu Eliz', imageUrl: 'https://ilmukomunikasi.uma.ac.id/wp-content/uploads/2023/06/Programming-vs-Web-Development.jpg' },
    });
    const vp = await prisma.mataKuliah.create({
        data: { nama: 'Visual Programming', kode: 'IMT002', namaDosen: 'Pak Mych', imageUrl: 'https://developer.android.com/static/develop/ui/compose/images/interop-stages.png?hl=id' },
    });

    const albert = await prisma.mahasiswa.create({ data: { nama: 'Albert', nim: '1076012510010' } });
    const fadhil= await prisma.mahasiswa.create({ data: { nama: 'Fadhil', nim: '1076012510011' } });
    const bradley = await prisma.mahasiswa.create({ data: { nama: 'Bradley', nim: '1076012510012' } });
    const andrew = await prisma.mahasiswa.create({ data: { nama: 'Andrew', nim: '1076012510013' } });
    const felix = await prisma.mahasiswa.create({ data: { nama: 'Felix', nim: '1076012510014' } });

    await prisma.kelas.createMany({
        data: [
            { matakuliahId: webprog.id, mahasiswaId: albert.id, tanggalKelas: new Date('2026-11-29'), jamKelas: '08:00' },
            { matakuliahId: webprog.id, mahasiswaId: fadhil.id, tanggalKelas: new Date('2026-11-29'), jamKelas: '08:00' },
            { matakuliahId: vp.id, mahasiswaId: bradley.id, tanggalKelas: new Date('2026-11-30'), jamKelas: '10:00' },
            { matakuliahId: vp.id, mahasiswaId: andrew.id, tanggalKelas: new Date('2026-11-30'), jamKelas: '10:00' },
            { matakuliahId: webprog.id, mahasiswaId: felix.id, tanggalKelas: new Date('2026-11-29'), jamKelas: '08:00' },
            { matakuliahId: vp.id, mahasiswaId: felix.id, tanggalKelas: new Date('2026-11-30'), jamKelas: '10:00' },
        ],
    });

    console.log('Seed successful');
}

main().finally(() => prisma.$disconnect());