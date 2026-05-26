# Plataforma de Gestion de Citas Medicas

Proyecto de taller en React para practicar `react-router-dom` con rutas estaticas y dinamicas.

## Objetivo

Implementar navegacion entre vistas de una plataforma clinica para:

- listar doctores y pacientes
- mostrar citas medicas
- navegar a detalles usando parametros en URL

## Tecnologias

- React 19
- Vite
- react-router-dom

## Rutas implementadas

Rutas estaticas:

- `/` Inicio
- `/doctores` Directorio de doctores
- `/pacientes` Listado de pacientes
- `/citas` Listado de citas
- `/acerca` Informacion del taller

Rutas dinamicas:

- `/pacientes/:patientId` Detalle de paciente
- `/citas/:appointmentId` Detalle de cita

Ruta adicional:

- `/inicio` redirige a `/`
- `*` pagina 404

## Ejecutar en local

```bash
npm install
npm run dev
```

## Validacion

```bash
npm run lint
npm run build
```

## Estructura principal

```txt
src/
  components/
    Layout.jsx
    Navbar.jsx
  data/
    mockData.js
  pages/
    HomePage.jsx
    DoctorsPage.jsx
    PatientsPage.jsx
    PatientDetailPage.jsx
    AppointmentsPage.jsx
    AppointmentDetailPage.jsx
    AboutPage.jsx
    NotFoundPage.jsx
  App.jsx
  main.jsx
  index.css
```

## Entregable sugerido

1. Crear el repositorio en GitHub.
2. Subir esta solucion con uno o mas commits.
3. Compartir la liga del repositorio.
