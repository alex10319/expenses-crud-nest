# Task Manager SSR - Backend

## Descripción

Este es un **backend mínimo en NestJS + TypeScript** para la prueba técnica de nivel semi-senior.  
Sirve datos de gastos en memoria para que el frontend React + TS pueda consumirlos.

El objetivo es que el candidato use este backend para completar la integración desde el frontend.

---

## Tecnologías

- Node.js
- Nest.js
- TypeScript

---

## Endpoints disponibles

Todos los endpoints se exponen bajo `/api/tasks`.

| Método | Ruta             | Descripción                    | Body (JSON)                         |
|--------|-----------------|--------------------------------|------------------------------------|
| GET    | `/api/expenses`     | Obtener todos los gastos       | -                                  |
| POST   | `/api/expenses`     | Crear nuevo gasto              | `{ "description": string, "amount": number, "category": "comida" | "transporte" | "ocio" | "otros" }` |
| PATCH  | `/api/expenses/:id` | Actualizar gasto existente     | `{ "description"?, "amount"?, "category"? }` |
| DELETE | `/api/expenses/:id` | Eliminar gasto por ID          | -                                  |

- Los IDs son números incrementales.
- Todos los datos se almacenan **en memoria**, no hay base de datos.

---

## Lo que tenés que hacer

1. Completar el ExpensesService

- Agregar los métodos:

- create(data: createExpenseDto): Expense

- update(id: number, data: updateExpenseDto): Expense | undefined

- delete(id: number): boolean

- findOne(id: number): Expense | undefined (opcional)

- El almacenamiento es en memoria usando el array expenses.

- Validación de endpoints con DTO Class Validator

---

## Instalación

1. Clonar el repo:

```bash
git clone <repo-url>
cd expenses-crud-nest
```

2. Instalar dependencias:

```bash
npm install
```

3. Levantar el proyecto:

```bash
npm run dev
```

---

## Notas

Este backend es solo para la prueba técnica, no está pensado para producción.

No requiere base de datos; los cambios se mantienen solo mientras el servidor esté corriendo.

El frontend debe apuntar a http://localhost:3000/api/expenses para hacer fetch de datos.