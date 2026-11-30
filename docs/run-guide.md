# Run the full stack
1. Start PostgreSQL:  `docker compose up -d db`
2. Backend (JDK 21 + Maven):  `cd backend && mvn spring-boot:run`  -> http://localhost:8080/swagger-ui.html
3. Frontend:  `cd frontend && npm run dev`  -> http://localhost:5173
Demo users (password demo123): employee@rx.com, agent@rx.com, admin@rx.com
Tests: `cd backend && mvn test`
