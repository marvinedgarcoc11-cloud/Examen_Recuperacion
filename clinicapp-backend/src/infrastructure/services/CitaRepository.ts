import { Op } from 'sequelize';
import Cita, { EstadoCita } from '../models/Cita';
import Doctor from '../models/Doctor';

export class CitaRepository {
  async findAll(estado?: string): Promise<Cita[]> {
    const where = estado ? { estado } : {};
    return Cita.findAll({
      where,
      include: [{ model: Doctor, as: 'doctor' }],
      order: [['fecha', 'ASC']],
    });
  }

  async findById(id: number): Promise<Cita | null> {
    return Cita.findByPk(id, {
      include: [{ model: Doctor, as: 'doctor' }],
    });
  }

  async create(data: {
    paciente: string;
    fecha: Date;
    motivo: string;
    estado: EstadoCita;
    doctor_id: number;
  }): Promise<Cita> {
    return Cita.create(data);
  }

  async updateEstado(id: number, estado: EstadoCita): Promise<[number]> {
    return Cita.update({ estado }, { where: { id } });
  }

  async delete(id: number): Promise<number> {
    return Cita.destroy({ where: { id } });
  }
}