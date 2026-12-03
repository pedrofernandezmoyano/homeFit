# HomeFit — Generador de Entrenamientos en Casa con IA

Aplicación web full-stack desarrollada en Angular y Node.js/Express conectada a la API de Google Gemini. Permite generar rutinas de entrenamiento en casa adaptadas al tiempo disponible, el nivel, el objetivo y el equipamiento real del usuario.

---

## Integrantes

- **Pedro Fernández Moyano**
- **Pablo Marín Martos**

---

## Reparto de tareas

| Apartado / Tarea | Responsable | Descripción del trabajo realizado |
| :--- | :--- | :--- |
| **Propuesta y diseño del prompt** | Pedro Fernández Moyano y Pablo Marín Martos | Definición del caso de uso, estructura JSON esperada, restricciones de seguridad y ajuste iterativo del prompt. |
| **Backend (Express + Gemini)** | Pedro Fernández Moyano | Implementación del servidor REST (`POST /api/entrenamiento`), validación de entrada (`400`), gestión de `.env`, integración con `@google/genai` y *fallback* entre modelos candidatos. |
| **Frontend (Componentes, servicio y Signals)** | Pablo Marín Martos | Estructura de componentes *standalone* (`WorkoutForm`, `WorkoutResult`), servicio `Workout` con `HttpClient`, interfaces TypeScript y gestión reactiva con Signals. |
| **Estilos CSS y experiencia de usuario** | Pablo Marín Martos | Diseño oscuro inspirado en Hevy con tarjetas modulares, chips de equipamiento, tabla responsiva, estados de carga/error y panel de demo técnica. |
| **Pruebas, documentación y presentación** | Pedro Fernández Moyano y Pablo Marín Martos | Pruebas funcionales de extremo a extremo, redacción del `README.md`, capturas de respaldo (Plan B) y preparación de la defensa en clase. |

---

## Arquitectura del proyecto

La aplicación separa el cliente en Angular del servidor en Express para proteger la clave de API (`GEMINI_API_KEY`) y validar las peticiones antes de consultar a Gemini:

```text
[ Angular (proyectoia/) ]  --->  POST /api/entrenamiento  --->  [ Node.js + Express (backend/) ]  --->  [ Google Gemini API ]
```

- **Frontend (`proyectoia/`):** Interfaz con componentes *standalone* (`WorkoutForm`, `WorkoutResult`), servicio con `HttpClient` y reactividad mediante Signals.
- **Backend (`backend/`):** Servidor Express con endpoint `POST /api/entrenamiento`, validación de datos de entrada (`400`), gestión de errores (`500`), uso del SDK `@google/genai` y *fallback* entre modelos candidatos.

---

## Estructura de carpetas

```text
angularIA/
├── backend/
│   ├── index.js
│   ├── .env.example
│   └── package.json
├── proyectoia/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── workout-form/
│   │   │   │   └── workout-result/
│   │   │   ├── services/
│   │   │   └── app.ts
│   │   └── styles.css
│   └── package.json
└── README.md
```

---

## Requisitos previos

- **Node.js** y **npm** instalados.
- **Angular CLI** instalado.
- Clave de API de **Google AI Studio** (`GEMINI_API_KEY`).

---

## Instalación y arranque

### 1. Backend (`backend/`)

```bash
cd backend
npm install
```

Crea el archivo `.env` a partir de `.env.example` y rellena tu clave:

```bash
cp .env.example .env
```

Contenido de `backend/.env`:

```env
PORT=3000
GEMINI_API_KEY=TU_API_KEY_AQUI
```

Arranca el servidor:

```bash
npm run dev
```

### 2. Frontend (`proyectoia/`)

En otra terminal, instala dependencias y levanta Angular:

```bash
cd proyectoia
npm install
ng serve
```

Abre la aplicación en `http://localhost:4200`.

---

## Prompt utilizado

```text
Actúa como un entrenador personal certificado, cercano y motivador, especializado en entrenamiento en casa.
Diseña una sesión de entrenamiento completa y segura con estos datos:
- Tiempo disponible: ${minutosNum} minutos
- Nivel: ${nivel}
- Objetivo: ${objetivo.trim()}
- Equipamiento disponible: ${listaEquipamiento}

Restricciones obligatorias:
1. Usa ÚNICAMENTE el equipamiento indicado (${listaEquipamiento}) o peso corporal. Nunca uses material que el usuario no tiene.
2. Ajusta el número de ejercicios, series, repeticiones y descansos para que toda la sesión (calentamiento, bloque principal y vuelta a la calma) quepa en ${minutosNum} minutos.
3. Adapta la dificultad y el volumen al nivel ${nivel}.
4. No incluyas datos personales.

Responde ÚNICAMENTE con un JSON válido usando exactamente esta estructura:
{
  "mensajeEntrenador": "Saludo breve, cercano y motivador",
  "calentamiento": "Resumen corto de 3-5 minutos de calentamiento",
  "ejercicios": [
    {
      "nombre": "Nombre del ejercicio",
      "series": 3,
      "repeticiones": "12 reps o 40 seg",
      "descanso": "45 seg",
      "consejoTecnico": "Explicación clara de cómo hacerlo bien y de forma segura",
      "busquedaDemo": "como hacer [nombre del ejercicio] tecnica correcta"
    }
  ],
  "enfriamiento": "Breve vuelta a la calma y estiramientos"
}
```

---

## Capturas de pantalla

- **Formulario de configuración:**  
  ![Formulario de HomeFit](docs/captura-formulario.png)
- **Resultado / tabla de ejercicios y panel de demo:**  
  ![Tabla de rutina HomeFit](docs/captura-resultado.png)
- **Estado de carga o mensaje de error:**  
  ![Estados de carga y error](docs/captura-estados.png)
  ![Estados de carga y error](docs/captura-error.png)