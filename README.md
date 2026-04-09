# Lanes

A full-stack CRUD application for managing shipping/logistics lanes. Built with Spring Boot 3 on the backend and Angular 18 on the frontend.

---

## Prerequisites

| Tool | Version |
|------|---------|
| JDK | 17+ |
| Maven | 3.9+ (or use the included `mvnw` wrapper) |
| Node.js | 20+ |
| npm | 10+ |
| Angular CLI | 18+ (`npm install -g @angular/cli`) |

---

## Setup & Running

### 1. Backend

```bash
cd backend
./mvnw spring-boot:run
# or: mvn spring-boot:run
```

The API starts on **http://localhost:8080**.  
H2 console is available at **http://localhost:8080/h2-console** (JDBC URL: `jdbc:h2:mem:lanesdb`).

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

The app starts on **http://localhost:4200** and proxies `/api/*` requests to the backend.

---

## Running Tests (Backend)

```bash
cd backend
./mvnw test
```

This runs both the Mockito unit test (`LaneServiceTest`) and the `@SpringBootTest` integration test (`LaneControllerIntegrationTest`).

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lanes` | List all lanes |
| GET | `/api/lanes/:id` | Get a single lane |
| POST | `/api/lanes` | Create a lane |
| PUT | `/api/lanes/:id` | Update a lane |
| DELETE | `/api/lanes/:id` | Delete a lane |

**Example request body (POST / PUT):**
```json
{
  "name": "Chicago — Dallas Express",
  "originCity": "Chicago",
  "destinationCity": "Dallas"
}
```

**Error response shape:**
```json
{
  "status": 400,
  "message": "Validation failed",
  "fieldErrors": {
    "name": ["Lane name is required"]
  }
}
```

---

## Project Structure

```
RootLogik/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/rootlogik/lanes/
│       │   ├── controller/     LaneController.java
│       │   ├── service/        LaneService.java
│       │   ├── repository/     LaneRepository.java
│       │   ├── entity/         Lane.java
│       │   ├── dto/            LaneRequestDTO, LaneResponseDTO, ApiErrorDTO
│       │   ├── mapper/         LaneMapper.java
│       │   └── exception/      LaneNotFoundException, GlobalExceptionHandler
│       └── test/java/com/rootlogik/lanes/
│           ├── service/        LaneServiceTest.java
│           └── controller/     LaneControllerIntegrationTest.java
└── frontend/
    ├── proxy.conf.json
    └── src/app/
        ├── core/
        │   ├── models/         lane.model.ts
        │   ├── services/       lane.service.ts, loading.service.ts, toast.service.ts
        │   └── interceptors/   loading.interceptor.ts
        ├── shared/components/
        │   ├── spinner/
        │   ├── toast/
        │   └── confirm-dialog/
        └── features/lanes/
            ├── lane-list/
            └── lane-form/
```

---

## Assumptions

- **H2 in-memory database** is used for simplicity; data resets on restart. Swap the datasource config for Postgres/MySQL in production.
- **No authentication** is implemented — outside the scope of this assessment.
- **`originCity` and `destinationCity`** are optional fields; only `name` is required.
- Frontend uses **Angular 18 standalone components** with the new control flow syntax (`@if`, `@for`) — no NgModules.
- The Angular dev server runs on port **4200** (default) and the proxy forwards `/api` traffic to port **8080**.

---

## Implementation Notes

- **Controller → Service → Repository** layering with DTOs at the API boundary — the `Lane` entity is never serialized directly.
- `LaneMapper` handles all entity↔DTO conversions to keep service logic clean.
- `GlobalExceptionHandler` (`@ControllerAdvice`) centralizes error responses into a consistent `{ status, message, fieldErrors }` shape.
- The loading interceptor uses Angular's functional `HttpInterceptorFn` API and a signal-based `LoadingService` to drive the full-screen spinner.
- Toast notifications are signal-driven and auto-dismiss after 4 s (errors stay for 6 s).
