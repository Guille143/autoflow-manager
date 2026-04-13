# AutoFlow Manager

AutoFlow Manager es una aplicación fullstack para la gestión de solicitudes de automatización.  
Permite registrar requerimientos, visualizar métricas, filtrar por estado y actualizar el progreso operativo desde una interfaz web moderna.

## Objetivo

El proyecto fue desarrollado como una demostración práctica de habilidades en desarrollo backend, modelado de datos, integración frontend-backend y construcción de herramientas orientadas a operaciones y automatización.

## Funcionalidades

- Crear solicitudes de automatización
- Listar todas las solicitudes registradas
- Consultar solicitudes por ID
- Actualizar estado de una solicitud
- Filtrar solicitudes por estado
- Visualizar métricas operativas en dashboard
- Persistencia de datos con SQLite
- Validación de estados con Enum
- Interfaz web responsive con modo oscuro

## Stack tecnológico

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Frontend
- HTML
- CSS
- JavaScript

## Estructura del proyecto

```bash
autoflow-manager/
│
├── app/
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models/
│   │   └── request.py
│   ├── schemas/
│   │   └── request.py
│   ├── routes/
│   │   └── request.py
│   ├── services/
│   ├── automations/
│   ├── templates/
│   │   └── index.html
│   └── static/
│       ├── style.css
│       └── app.js
│
├── docs/
├── logs/
├── tests/
├── requirements.txt
├── README.md
└── .gitignore