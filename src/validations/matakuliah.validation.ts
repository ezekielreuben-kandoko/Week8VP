import { z } from 'zod';

export const matakuliah = z.object({
    nama: z.string().trim().min(1),
    kode: z.string().trim().min(1),
    namaDosen: z.string().trim().min(1),
    imageUrl: z.url().nullable().optional(),
}).strict();
export const updateMataKuliah = matakuliah.partial().refine(function hasFields(input) {
    return Object.keys(input).length > 0;
}, 'At least one field is required');
export const emptyBody = z.object({}).strict().optional();