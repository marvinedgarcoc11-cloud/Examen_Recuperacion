import Doctor from '../models/Doctor';

export class DoctorRepository {
  async findAll(): Promise<Doctor[]> {
    return Doctor.findAll({ order: [['nombre', 'ASC']] });
  }

  async findById(id: number): Promise<Doctor | null> {
    return Doctor.findByPk(id);
  }

  async create(data: { nombre: string; especialidad: string; telefono: string }): Promise<Doctor> {
    return Doctor.create(data);
  }

  async update(id: number, data: Partial<{ nombre: string; especialidad: string; telefono: string }>): Promise<[number]> {
    return Doctor.update(data, { where: { id } });
  }

  async delete(id: number): Promise<number> {
    return Doctor.destroy({ where: { id } });
  }
}