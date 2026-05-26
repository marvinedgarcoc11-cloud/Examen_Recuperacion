import { CitaRepository } from '../../infrastructure/services/CitaRepository';
import { DoctorRepository } from '../../infrastructure/services/DoctorRepository';
import { EstadoCita } from '../../infrastructure/models/Cita';

const ESTADOS_VALIDOS: EstadoCita[] = ['programada', 'en curso', 'finalizada'];

export class CitaService {
  private citaRepo: CitaRepository;
  private doctorRepo: DoctorRepository;

  constructor() {
    this.citaRepo = new CitaRepository();
    this.doctorRepo = new DoctorRepository();
  }

  async getAll(estado?: string) {
    return this.citaRepo.findAll(estado);
  }

  async getById(id: number) {
    const cita = await this.citaRepo.findById(id);
    if (!cita) throw new Error('Cita no encontrada');
    return cita;
  }

  async create(paciente: string, fecha: Date, motivo: string, doctor_id: number) {
    if (!paciente || !fecha || !motivo || !doctor_id) {
      throw new Error('Todos los campos son requeridos');
    }
    const doctor = await this.doctorRepo.findById(doctor_id);
    if (!doctor) throw new Error('El doctor indicado no existe');

    return this.citaRepo.create({ paciente, fecha, motivo, estado: 'programada', doctor_id });
  }

  async updateEstado(id: number, estado: EstadoCita) {
    if (!ESTADOS_VALIDOS.includes(estado)) {
      throw new Error(`Estado inválido. Debe ser: ${ESTADOS_VALIDOS.join(', ')}`);
    }
    await this.getById(id);
    return this.citaRepo.updateEstado(id, estado);
  }

  async delete(id: number) {
    await this.getById(id);
    return this.citaRepo.delete(id);
  }
}