-- CreateTable
CREATE TABLE "matakuliah" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "namaDosen" TEXT NOT NULL,
    "imageUrl" TEXT,

    CONSTRAINT "matakuliah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mahasiswa" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "nim" TEXT NOT NULL,

    CONSTRAINT "mahasiswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kelas" (
    "id" SERIAL NOT NULL,
    "matakuliah_id" INTEGER NOT NULL,
    "mahasiswa_id" INTEGER NOT NULL,
    "tanggalKelas" DATE NOT NULL,
    "jamKelas" TEXT NOT NULL,

    CONSTRAINT "kelas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "matakuliah_kode_key" ON "matakuliah"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "mahasiswa_nim_key" ON "mahasiswa"("nim");

-- CreateIndex
CREATE INDEX "kelas_matakuliah_id_idx" ON "kelas"("matakuliah_id");

-- CreateIndex
CREATE INDEX "kelas_mahasiswa_id_idx" ON "kelas"("mahasiswa_id");

-- AddForeignKey
ALTER TABLE "kelas" ADD CONSTRAINT "kelas_matakuliah_id_fkey" FOREIGN KEY ("matakuliah_id") REFERENCES "matakuliah"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kelas" ADD CONSTRAINT "kelas_mahasiswa_id_fkey" FOREIGN KEY ("mahasiswa_id") REFERENCES "mahasiswa"("id") ON DELETE CASCADE ON UPDATE CASCADE;
