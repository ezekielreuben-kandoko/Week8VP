import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { mataKuliahService as service } from '../services/matakuliah.service';
import { emptyBody, matakuliah, updateMataKuliah } from '../validations/matakuliah.validation';
import { ErrorResponse } from '../models/error.response';
import {
    toMataKuliahKelasResponse,
    toMataKuliahResponse,
    toMataKuliahWithMahasiswaResponse,
} from '../models/matakuliah.response';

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
        return res.json((await service.list()).map(toMataKuliahWithMahasiswaResponse));
    } catch (error) {
        return next(error);
    }
}

export async function listKelas(req: Request, res: Response, next: NextFunction) {
    const body = emptyBody.safeParse(req.body);
    if (!body.success) {
        return res.status(400).json({ error: z.prettifyError(body.error) } satisfies ErrorResponse);
    }
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    try {
        const result = await service.listKelas(id);
        if (!result) {
            return res.status(404).json({ error: 'Mata kuliah not found' } satisfies ErrorResponse);
        }
        return res.json(toMataKuliahKelasResponse(result));
    } catch (error) {
        return next(error);
    }
}

export async function create(req: Request, res: Response, next: NextFunction) {
    const input = matakuliah.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.status(201).json(toMataKuliahResponse(await service.create(input.data)));
    } catch (error) {
        return next(error);
    }
}

export async function update(req: Request, res: Response, next: NextFunction) {
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    const input = updateMataKuliah.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.json(toMataKuliahResponse(await service.update(id, input.data)));
    } catch (error) {
        return next(error);
    }
}

export async function replace(req: Request, res: Response, next: NextFunction) {
    const id = idFrom(req);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' } satisfies ErrorResponse);
    }
    const input = matakuliah.safeParse(req.body);
    if (!input.success) {
        return res.status(400).json({ error: z.prettifyError(input.error) } satisfies ErrorResponse);
    }
    try {
        return res.json(toMataKuliahResponse(await service.replace(id, input.data)));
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