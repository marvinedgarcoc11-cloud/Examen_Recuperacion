import { Request, Response } from 'express';
import { DoctorService } from '../../domain/services/DoctorService';

const service = new DoctorService();

export class DoctorController {
  async getAll(req: Request, res: Response) {
    try {
      const data = await service.getAll();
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
      const { nombre, especialidad, telefono } = req.body;
      const data = await service.create(nombre, especialidad, telefono);
      res.status(201).json(data);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      await service.update(Number(req.params.id), req.body);
      res.json({ message: 'Doctor actualizado' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      await service.delete(Number(req.params.id));
      res.json({ message: 'Doctor eliminado' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }
}