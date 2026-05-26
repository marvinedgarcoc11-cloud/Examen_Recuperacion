import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DoctorService } from '../../services/doctor';
import { Doctor } from '../../interfaces/doctor.interface';

@Component({
  selector: 'app-doctores',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  templateUrl: './doctores.html',
})
export class DoctoresComponent implements OnInit {
  doctores: Doctor[] = [];
  form: FormGroup;
  editingId: number | null = null;
  displayedColumns = ['nombre', 'especialidad', 'telefono', 'acciones'];

  constructor(
    private fb: FormBuilder,
    private doctorService: DoctorService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      nombre:       ['', [Validators.required, Validators.minLength(3)]],
      especialidad: ['', Validators.required],
      telefono:     ['', [Validators.required, Validators.pattern(/^\d{8,15}$/)]],
    });
  }

  ngOnInit(): void {
    this.loadDoctores();
  }

  loadDoctores(): void {
    this.doctorService.getAll().subscribe({
      next: (data) => (this.doctores = data),
      error: () => this.snack.open('Error al cargar doctores', 'Cerrar', { duration: 3000 }),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const doctor: Doctor = this.form.value;

    if (this.editingId) {
      this.doctorService.update(this.editingId, doctor).subscribe({
        next: () => {
          this.snack.open('Doctor actualizado ✅', '', { duration: 2000 });
          this.resetForm();
          this.loadDoctores();
        },
        error: () => this.snack.open('Error al actualizar', 'Cerrar', { duration: 3000 }),
      });
    } else {
      this.doctorService.create(doctor).subscribe({
        next: () => {
          this.snack.open('Doctor creado ✅', '', { duration: 2000 });
          this.resetForm();
          this.loadDoctores();
        },
        error: () => this.snack.open('Error al crear doctor', 'Cerrar', { duration: 3000 }),
      });
    }
  }

  edit(doctor: Doctor): void {
    this.editingId = doctor.id!;
    this.form.patchValue(doctor);
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar este doctor?')) return;
    this.doctorService.delete(id).subscribe({
      next: () => {
        this.snack.open('Doctor eliminado', '', { duration: 2000 });
        this.loadDoctores();
      },
      error: () => this.snack.open('Error al eliminar', 'Cerrar', { duration: 3000 }),
    });
  }

  resetForm(): void {
    this.form.reset();
    this.editingId = null;
  }
}