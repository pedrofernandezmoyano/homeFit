import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

export type WorkoutLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export interface WorkoutRequest {
  minutos: number;
  equipamiento: string[];
  nivel: WorkoutLevel;
  objetivo: string;
}

export interface ExerciseItem {
  nombre: string;
  series: number;
  repeticiones: string;
  descanso: string;
  consejoTecnico: string;
  busquedaDemo: string;
}

export interface WorkoutResponse {
  mensajeEntrenador: string;
  calentamiento: string;
  ejercicios: ExerciseItem[];
  enfriamiento: string;
}

@Injectable({
  providedIn: 'root',
})
export class Workout {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/entrenamiento';

  generateWorkout(payload: WorkoutRequest): Observable<WorkoutResponse> {
    return this.http.post<WorkoutResponse>(this.apiUrl, payload).pipe(
      catchError((error: HttpErrorResponse) => {
        const message =
          typeof error.error?.error === 'string'
            ? error.error.error
            : 'No se pudo contactar con el servidor de HomeFit. Comprueba que el backend está activo.';
        return throwError(() => new Error(message));
      })
    );
  }
}