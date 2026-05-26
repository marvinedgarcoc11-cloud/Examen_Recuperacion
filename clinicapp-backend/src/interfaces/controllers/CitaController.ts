import { Request, Response } from 'express';
import { CitaService } from '../../domain/services/CitaService';
import { EstadoCita } from '../../infrastructure/models/Cita';

const service = new CitaService();

export class CitaController {
  async getAll(req: Request, res: Response) {
    try {
      const estado = req.query.estado as string | undefined;
      const data = await service.getAll(estado);
      res.json(data);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const data = await service.getById(Number(req.params.id));
      res.json(data);
    } catch (e: any) {
      res.status(404).json({ error: e.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const { paciente, fecha, motivo, doctor_id } = req.body;
      const data = await service.create(paciente, new Date(fecha), motivo, Number(doctor_id));
      res.status(201).json(data);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  async updateEstado(req: Request, res: Response) {
    try {
      const { estado } = req.body;
      await service.updateEstado(Number(req.params.id), estado as EstadoCita);
      res.json({ message: 'Estado actualizado' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      await service.delete(Number(req.params.id));
      res.json({ message: 'Cita eliminada' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }
}