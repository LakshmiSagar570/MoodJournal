# MoodJournal

Mood Journal is a full‑stack web application for logging daily moods, tracking emotional patterns, and visualizing insights. This repository contains an Angular frontend and an ASP.NET Core backend (multiple small projects under `MyDotnet`) that together provide a simple mood-tracking experience.

Repository snapshot
- Angular frontend: `Angular projects/mood/` — an Angular CLI app (generated with Angular CLI v20.0.2).
- .NET backend: `MyDotnet/` — contains at least `MoodJournalApi` (targets .NET 9.0) and `login` (targets .NET 8.0) projects.
- Test helper: `test-mood-update.js` — a Node script that posts mood entries to the API (localhost:5063).
- Docs: root `README.md` (this file) and a dedicated README for the Angular project at `Angular projects/mood/README.md`.

Quick overview of what works out of the box
- Frontend expects a backend API at http://localhost:5063 (see `Angular projects/mood/src/environments/environment.ts`).
- Backend projects appear to have been built locally (there are `obj/` and `bin/` artifacts committed in `MyDotnet/*/obj/Debug/*`).
- The Angular app uses standard Angular services and a `MoodService` to call the backend (`/api/Mood` endpoints).
- A small test script (`test-mood-update.js`) can be used to exercise the API once the backend is running.

Tech stack
- Frontend: Angular (v20.x), TypeScript, RxJS, Angular CLI
- Backend: ASP.NET Core (projects targeting net9.0 and net8.0)
- Runtime / tooling: Node.js, npm, Angular CLI, .NET SDK
- Dev/test: Karma/Jasmine (Angular unit tests), Node for small test scripts

Prerequisites
- Git
- Node.js 18+ (LTS) and npm
- Angular CLI (recommended v20.x): npm i -g @angular/cli@20
- .NET SDK: .NET 9 SDK (installing .NET 9 covers the net9.0 project; the `login` project targets net8.0 — installing the latest 9.x SDK will support building both)
- Optional: a modern browser, Docker (if you wish to containerize)

Repository structure (important paths)
- Angular projects/mood/ — Angular application (source, tests, environment)
  - src/environments/environment.ts — points to the API URLs (default: http://localhost:5063)
  - src/app/services/mood-entry.service.ts — service that talks to backend endpoints
  - README.md — Angular project README with build & test commands
- MyDotnet/
  - MoodJournalApi/ — ASP.NET Core API project (target net9.0)
  - login/ — small login project (target net8.0)
- test-mood-update.js — Node script to POST mood entries to the API

Setup and development

1. Clone the repository
```bash
git clone https://github.com/LakshmiSagar570/MoodJournal.git
cd MoodJournal
```

2. Backend: run the ASP.NET API(s)
- Open a terminal and run the API project(s). Example for MoodJournalApi (adjust path if project file is elsewhere):

```bash
cd "MyDotnet/MoodJournalApi"
# Restore, build and run
dotnet restore
dotnet build
# Ensure the API listens on port 5063 (frontend expects that port).
# Option A: use --urls to force the URL
dotnet run --urls "http://localhost:5063"
# Option B: update Properties/launchSettings.json or set ASPNETCORE_URLS
# Example:
# ASPNETCORE_URLS="http://localhost:5063" dotnet run
```

- If you also use the `login` project, run it similarly:
```bash
cd ../login
dotnet restore
dotnet run --urls "http://localhost:5063"
```
Note: If both projects need to run simultaneously, give each a different port and update `Angular projects/mood/src/environments/environment.ts` accordingly (or use a proxy).

3. Frontend: install and run the Angular app
Open a second terminal:

```bash
cd "Angular projects/mood"
npm install
# Run dev server (default port 4200)
ng serve --open
# or
npm start
```

The app will run at http://localhost:4200 by default and will make API requests to the base URL configured in `src/environments/environment.ts` (defaults to http://localhost:5063).

Test the API with the included script
- After your API is running on port 5063, you can use the Node test script:

```bash
# from repository root
node test-mood-update.js
```

This script will POST sample mood entries to `http://localhost:5063/api/Mood`. Inspect script output for status or errors.

Running and building (summary)
- Frontend
  - Dev: ng serve
  - Unit tests: ng test
  - Build (production): ng build --configuration production
- Backend (.NET)
  - Restore/build: dotnet restore && dotnet build
  - Run: dotnet run --urls "http://localhost:5063"
  - (Optional) Publish for production: dotnet publish -c Release -o ./publish

Environment configuration
- Angular environment: `Angular projects/mood/src/environments/environment.ts`
  - apiUrl: 'http://localhost:5063/api/Mood'
  - loginApiUrl: 'http://localhost:5063/api/Auth'
  - apiBaseUrl: 'http://localhost:5063'
- To avoid CORS in development, either:
  - Enable CORS in the ASP.NET backend for `http://localhost:4200`, or
  - Use an Angular proxy (see example below).

Example Angular proxy (save as `proxy.conf.json` in `Angular projects/mood/`):
```json
{
  "/api": {
    "target": "http://localhost:5063",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "info"
  }
}
```
Start Angular with the proxy:
```bash
ng serve --proxy-config proxy.conf.json
```

CORS note
- If you see CORS errors from the browser, ensure backend allows cross-origin requests from your frontend host (e.g., `http://localhost:4200`). In ASP.NET Core, add CORS policy in Program.cs:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("DevCors", policy =>
        policy.AllowAnyHeader().AllowAnyMethod().WithOrigins("http://localhost:4200"));
});

app.UseCors("DevCors");
```

Integration tips
- To serve the Angular build from ASP.NET Core, build the Angular app (`ng build`) and copy the contents of `dist/<project>` into the ASP.NET project's `wwwroot` folder (or configure the .NET project to serve static files from the Angular `dist` output).
- Alternatively, host frontend and backend separately and configure environment variables or a reverse proxy.

Tests
- Frontend unit tests: `ng test` (Karma + Jasmine). See `Angular projects/mood/README.md` for details.
- Backend tests: none detected in the repository root; if you add test projects run `dotnet test`.

Recommended next steps (if you plan to maintain or publish)
- Remove committed build artifacts and `obj/bin` folders from `MyDotnet/*` and add them to `.gitignore`.
- Add a `LICENSE` file (no license detected in repo root).
- Add a `README.md` at the repo root (this file covers that), and ensure `MyDotnet/*` contains appropriate `.csproj` and launch settings.
- Add `package.json` root scripts in the Angular project (if missing) for easier `npm start` usage.
- Add CI (GitHub Actions) to run `ng test` and `dotnet build` on push/PR.
- Add sample or seed data and API documentation (Swagger) to help testers.

Troubleshooting
- If the Angular app cannot connect to the API:
  - Confirm API is listening on the expected port (`5063`) and reachable via curl or browser.
  - If using HTTPS in API, adjust environment URLs or serve API via HTTP for local development.
- If `node test-mood-update.js` fails:
  - Ensure the API is running on the port referenced in the script (defaults to 5063).
  - Check that the endpoint `/api/Mood` exists and accepts POST requests.

Contributing
- Fork → branch → PR.
- Preferred contributions:
  - Extract backend controllers and DTOs into documented API endpoints (add OpenAPI/Swagger).
  - Extract Angular styles & components into reusable modules and add E2E tests.
  - Add `requirements` / `.NET global.json` / `engines` to pin SDKs when needed.
  - Add a `LICENSE` (recommended: MIT) and `.gitignore`.

License
- No license file detected in the repository root. Add a LICENSE file if you want to make the project open-source. MIT is a permissive, popular choice.

Maintainer / Contact
- Repository owner: LakshmiSagar570
- Repo: https://github.com/LakshmiSagar570/MoodJournal

If you'd like, I can:
- prepare a cleaned README commit/PR that removes binary artifacts from `MyDotnet/*/obj` and `bin`,
- generate a sample `proxy.conf.json` and `launchSettings.json` snippet for the backend,
- or produce a Docker Compose file to run the Angular frontend and .NET API together for development. Tell me which and I will create the files and a PR.
