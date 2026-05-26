import { DoctorRepository } from '../../infrastructure/services/DoctorRepository';

export class DoctorService {
  private repo: DoctorRepository;

  constructor() {
    this.repo = new DoctorRepository();
  }

  async getAll() {
    return this.repo.findAll();
  }

  async getById(id: number) {
    const doctor = await this.repo.findById(id);
    if (!doctor) throw new Error('Doctor no encontrado');
    return doctor;
  }

  async create(nombre: string, especialidad: string, telefono: string) {
    if (!nombre || !especialidad || !telefono) {
      throw new Error('Todos los campos son requeridos');
    }
    return this.repo.create({ nombre, especialidad, telefono });
  }

  async update(id: number, data: Partial<{ nombre: string; especialidad: string; telefono: string }>) {
    await this.getById(id);
    return this.repo.update(id, data);
  }

  async delete(id: number) {
    await this.getById(id);
    return this.repo.delete(id);
  }
}