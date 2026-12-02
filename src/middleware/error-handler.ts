import { Prisma } from '@prisma/client';
import { ErrorRequestHandler } from 'express';
import { ErrorResponse } from '../models/error.response';

export const errorHandler: ErrorRequestHandler = function errorHandler(error, _req, res, _next) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // P2025: data yang diubah/dihapus tidak ditemukan
        if (error.code === 'P2025') {
            const model = error.meta?.modelName === 'MataKuliah' ? 'Mata kuliah' : error.meta?.modelName;
            res.status(404).json({ error: `${typeof model === 'string' ? model : 'Record'} not found` } satisfies ErrorResponse);
            return;
        }
        // P2002: nilai unik (nim / kode) sudah dipakai
        if (error.code === 'P2002') {
            const target = error.meta?.target;
            const field = Array.isArray(target) ? target.join(', ') : typeof target === 'string' ? target : 'nim or kode';
            res.status(409).json({ error: `${field} already exists` } satisfies ErrorResponse);
            return;
        }
        // P2003: foreign key tidak valid (mata kuliah / mahasiswa tidak ada)
        if (error.code === 'P2003') {
            res.status(404).json({ error: 'Mahasiswa or mata kuliah not found' } satisfies ErrorResponse);
            return;
        }
    }
    if (error instanceof SyntaxError && 'body' in error) {
        res.status(400).json({ error: 'Invalid JSON body' } satisfies ErrorResponse);
        return;
    }
    if (error?.type === 'entity.too.large') {
        res.status(413).json({ error: 'Request body is too large' } satisfies ErrorResponse);
        return;
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error' } satisfies ErrorResponse);
};