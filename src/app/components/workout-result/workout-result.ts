import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExerciseItem, WorkoutResponse } from '../../services/workout';

@Component({
  selector: 'app-workout-result',
  imports: [CommonModule],
  templateUrl: './workout-result.html',
  styleUrl: './workout-result.css',
})
export class WorkoutResult {
  @Input() loading = false;
  @Input() errorMessage: string | null = null;
  @Input() workout: WorkoutResponse | null = null;

  selectedExercise: ExerciseItem | null = null;

  toggleDemo(exercise: ExerciseItem): void {
    this.selectedExercise =
      this.selectedExercise?.nombre === exercise.nombre ? null : exercise;
  }

  getYoutubeDemoUrl(exercise: ExerciseItem): string {
    const query = encodeURIComponent(
      exercise.busquedaDemo || `como hacer ${exercise.nombre} tecnica correcta`
    );
    return `https://www.youtube.com/results?search_query=${query}`;
  }
}