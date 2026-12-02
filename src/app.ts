import cors from 'cors';
import express, { Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from './middleware/error-handler';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import mataKuliahRoutes from './routes/matakuliah.routes';
import { ErrorResponse } from './models/error.response';
import { openAPIDocument } from './validations/open-api';

const app = express();

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'QUERY'],
}));
app.use(express.json());
app.get('/openapi.json', function openAPIJson(_req: Request, res: Response) {
    res.json(openAPIDocument);
});
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openAPIDocument));
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', mataKuliahRoutes);
app.use(function notFound(_req: Request, res: Response) {
    res.status(404).json({ error: 'Route not found' } satisfies ErrorResponse);
});

app.use(errorHandler);

export default app;