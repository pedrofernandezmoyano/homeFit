import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Workout, WorkoutRequest, WorkoutResponse } from './services/workout';
import { WorkoutForm } from './components/workout-form/workout-form';
import { WorkoutResult } from './components/workout-result/workout-result';

@Component({
  selector: 'app-root',
  imports: [CommonModule, WorkoutForm, WorkoutResult],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly workoutService = inject(Workout);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly workout = signal<WorkoutResponse | null>(null);

  onGenerateWorkout(payload: WorkoutRequest): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.workout.set(null);

    this.workoutService.generateWorkout(payload).subscribe({
      next: (response) => {
        this.workout.set(response);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message || 'Ha ocurrido un error inesperado.');
        this.loading.set(false);
      },
    });
  }
}