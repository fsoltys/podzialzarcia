# Podział Żarcia

Prosta i wygodna aplikacja (w tym PWA) do rozliczania wspólnych rachunków za jedzenie ze znajomymi. Funkcjonuje jako monorepo podzielone na backend oraz frontend.

## Stack Technologiczny
* **Frontend**: React + Vite, Zustand (stan), interfejs Glassmorphism.
* **Backend**: Node.js + Express, Mongoose.
* **Baza Danych**: MongoDB.
* **Infrastruktura**: Docker & Docker Compose.

## Szybkie uruchomienie (Docker)

Aby uruchomić całą aplikację (zarówno bazę danych, serwer API, jak i zbudowaną aplikację frontendową serwowaną przez Nginx), wystarczy w głównym folderze odpalić:

```bash
docker-compose up -d --build
```

* **Aplikacja (Frontend)** będzie dostępna w przeglądarce pod adresem: `http://localhost` (port 80)
* **API (Backend)** będzie dostępne pod adresem: `http://localhost:3001`
