import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { CitaService } from '../../services/cita';
import { DoctorService } from '../../services/doctor';
import { Cita, EstadoCita } from '../../interfaces/cita.interface';
import { Doctor } from '../../interfaces/doctor.interface';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatTableModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatChipsModule,
  ],
  templateUrl: './citas.html',
})
export class CitasComponent implements OnInit {
  citas: Cita[] = [];
  doctores: Doctor[] = [];
  form: FormGroup;
  filtroEstado: string = '';
  estados: EstadoCita[] = ['programada', 'en curso', 'finalizada'];
  displayedColumns = ['paciente', 'fecha', 'motivo', 'doctor', 'estado', 'acciones'];

  constructor(
    private fb: FormBuilder,
    private citaService: CitaService,
    private doctorService: DoctorService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      paciente:  ['', [Validators.required, Validators.minLength(3)]],
      fecha:     ['', Validators.required],
      motivo:    ['', [Validators.required, Validators.minLength(5)]],
      doctor_id: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadDoctores();
    this.loadCitas();
  }

  loadDoctores(): void {
    this.doctorService.getAll().subscribe({
      next: (data) => (this.doctores = data),
      error: () => this.snack.open('Error al cargar doctores', 'Cerrar', { duration: 3000 }),
    });
  }

  loadCitas(): void {
    this.citaService.getAll(this.filtroEstado || undefined).subscribe({
      next: (data) => (this.citas = data),
      error: () => this.snack.open('Error al cargar citas', 'Cerrar', { duration: 3000 }),
    });
  }

  onFiltroChange(): void {
    this.loadCitas();
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const cita: Cita = { ...this.form.value, estado: 'programada' };

    this.citaService.create(cita).subscribe({
      next: () => {
        this.snack.open('Cita creada ✅', '', { duration: 2000 });
        this.form.reset();
        this.loadCitas();
      },
      error: () => this.snack.open('Error al crear cita', 'Cerrar', { duration: 3000 }),
    });
  }

  cambiarEstado(cita: Cita, nuevoEstado: EstadoCita): void {
    this.citaService.updateEstado(cita.id!, nuevoEstado).subscribe({
      next: () => {
        this.snack.open('Estado actualizado ✅', '', { duration: 2000 });
        this.loadCitas();
      },
      error: () => this.snack.open('Error al actualizar estado', 'Cerrar', { duration: 3000 }),
    });
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar esta cita?')) return;
    this.citaService.delete(id).subscribe({
      next: () => {
        this.snack.open('Cita eliminada', '', { duration: 2000 });
        this.loadCitas();
      },
      error: () => this.snack.open('Error al eliminar', 'Cerrar', { duration: 3000 }),
    });
  }

  getEstadoColor(estado: string): string {
    const colors: Record<string, string> = {
      'programada': 'primary',
      'en curso': 'accent',
      'finalizada': '',
    };
    return colors[estado] || '';
  }
}