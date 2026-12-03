import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { WorkoutLevel, WorkoutRequest } from '../../services/workout';

function minSelectedItems(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!Array.isArray(value) || value.length < min) {
      return { minSelected: { required: min } };
    }
    return null;
  };
}

@Component({
  selector: 'app-workout-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './workout-form.html',
  styleUrl: './workout-form.css',
})
export class WorkoutForm {
  private readonly fb = inject(FormBuilder);

  @Input() loading = false;
  @Output() submitWorkout = new EventEmitter<WorkoutRequest>();

  readonly equipmentOptions: string[] = [
    'Sin material (peso corporal)',
    'Esterilla',
    'Mancuernas',
    'Bandas elásticas',
    'Kettlebell',
    'Barra de dominadas',
    'Silla o banco estable',
  ];

  readonly levels: WorkoutLevel[] = ['Principiante', 'Intermedio', 'Avanzado'];

  readonly goals: string[] = [
    'Full Body equilibrado',
    'Fuerza y tonificación',
    'Quema de grasa / Cardio',
    'Movilidad y core',
  ];

  readonly form = this.fb.nonNullable.group({
    minutos: [30, [Validators.required, Validators.min(10), Validators.max(120)]],
    nivel: ['Intermedio' as WorkoutLevel, [Validators.required]],
    objetivo: ['Full Body equilibrado', [Validators.required]],
    equipamiento: [['Sin material (peso corporal)'] as string[], [minSelectedItems(1)]],
  });

  isEquipmentSelected(item: string): boolean {
    return this.form.controls.equipamiento.value.includes(item);
  }

  toggleEquipment(item: string): void {
    const control = this.form.controls.equipamiento;
    const current = control.value;
    const updated = current.includes(item)
      ? current.filter((eq) => eq !== item)
      : [...current, item];

    control.setValue(updated);
    control.markAsTouched();
    control.updateValueAndValidity();
  }

  onSubmit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid || this.loading) {
      return;
    }

    const raw = this.form.getRawValue();
    this.submitWorkout.emit({
      minutos: Number(raw.minutos),
      equipamiento: raw.equipamiento,
      nivel: raw.nivel,
      objetivo: raw.objetivo,
    });
  }
}