# Historical Token Price Oracle

An application for requesting historical token prices, working with cached price records, and handling missing time points using interpolation.

## Architecture
The repository contains `frontend/`, `backend/`, `shared/`, and `config/` directories, plus a `Dockerfile` and `docker-compose.yml`.

Technologies referenced in the project documentation include Next.js, Express, BullMQ, Redis, MongoDB and the Alchemy SDK. Check the individual service configuration files to confirm compatible versions.

## Local development
1. Review the services in `docker-compose.yml` and install Docker.
2. Copy `.env.example` to a local `.env` file.
3. Obtain a **new** Alchemy key (do not reuse a previously exposed key).
4. Configure backend and frontend services as required by their respective configuration.
5. Run `docker compose up --build` after verifying all environment variables.

## Testing
Review `backend/` for the existing interpolation test. Follow the package scripts and dependencies defined by that service.

## Security advisory
A nonempty `ALCHEMY_API_KEY` was previously committed to this public repository. Its tracked `.env` file has been removed from the current branch, but **the credential can remain in historical commits** and must be revoked/rotated at Alchemy. Do not assume deleting a file or adding `.gitignore` makes the old key safe.

The repository now ignores `.env` and `node_modules` and supplies a placeholder `.env.example`.

## Status and limitations
Application functionality, service connectivity and deployed performance have not been validated in this audit. Avoid using the application with real assets until key rotation and security checks are complete.
