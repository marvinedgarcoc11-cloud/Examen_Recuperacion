import { Router } from 'express';
import { CitaController } from '../controllers/CitaController';

const router = Router();
const ctrl = new CitaController();

router.get('/', (req, res) => ctrl.getAll(req, res));
router.get('/:id', (req, res) => ctrl.getById(req, res));
router.post('/', (req, res) => ctrl.create(req, res));
router.patch('/:id/estado', (req, res) => ctrl.updateEstado(req, res));
router.delete('/:id', (req, res) => ctrl.delete(req, res));

export default router;