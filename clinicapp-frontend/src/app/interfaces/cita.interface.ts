import { Doctor } from './doctor.interface';

export type EstadoCita = 'programada' | 'en curso' | 'finalizada';

export interface Cita {
  id?: number;
  paciente: string;
  fecha: string;
  motivo: string;
  estado: EstadoCita;
  doctor_id: number;
  doctor?: Doctor;
}