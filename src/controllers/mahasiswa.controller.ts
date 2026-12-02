import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { mahasiswaService as service } from '../services/mahasiswa.service';
import { emptyBody, kelas, mahasiswa, updateMahasiswa } from '../validations/mahasiswa.validation';
import { ErrorResponse } from '../models/error.response';
import { toMahasiswaResponse } from '../models/mahasiswa.response';
import { toKelasResponse } from '../models/kelas.response';

function idFrom(req: Request): number | null {
    const id = z.coerce.number().int().positive().safeParse(req.params.id);
    return id.success ? id.data : null;
}

export async function list(req: Request, res: Response, next: NextFunction) {
    const body = emptyBody.safeParse(req.body);
    if (!body.success) {
        return res.status(400).json({ error: z.prettifyError(body.error) } satisfies ErrorResponse);
    }
    try {
        return res.json((await service.list()).map(toMahasiswaResponse));
    } catch (error) {
        return next(error);
    }
}

export async function create(req: Request, res: Response, next: NextFunction) {
    const input = mahasiswa.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.status(201).json(toMahasiswaResponse(await service.create(input.data)));
    } catch (error) {
        return next(error);
    }
}

export async function update(req: Request, res: Response, next: NextFunction) {
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    const input = updateMahasiswa.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.json(toMahasiswaResponse(await service.update(id, input.data)));
    } catch (error) {
        return next(error);
    }
}

export async function replace(req: Request, res: Response, next: NextFunction) {
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    const input = mahasiswa.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.json(toMahasiswaResponse(await service.replace(id, input.data)));
    } catch (error) {
        return next(error);
    }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
    const body = emptyBody.safeParse(req.body);
    if (!body.success) {
        return res.status(400).json({ error: z.prettifyError(body.error) } satisfies ErrorResponse);
    }
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    try {
        await service.remove(id);
        return res.status(204).end();
    } catch (error) {
        return next(error);
    }
}

export async function addToKelas(req: Request, res: Response, next: NextFunction) {
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    const input = kelas.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.status(201).json(toKelasResponse(await service.addToKelas(id, input.data)));
    } catch (error) {
        return next(error);
    }
}