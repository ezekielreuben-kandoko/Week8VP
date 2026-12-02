import { Router } from 'express';
import * as controller from '../controllers/mahasiswa.controller';

const router = Router();
router.get('/', controller.list);
router.post('/', controller.create);
router.put('/:id', controller.replace);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/kelas', controller.addToKelas);

export default router;