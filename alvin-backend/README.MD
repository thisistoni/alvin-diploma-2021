# Alvin API (Express/MongoDB)

This service powers the Alvin finance dashboard. It was originally created as part of the 2021/22 diploma project at HTBLVA Wien Spengergasse in cooperation with Decoderate e.U.

## Setup

```bash
cd alvin-backend
npm install
```

### Environment Variables

The server reads its configuration through the helper in `config/index.js`. Copy `env.example` to `.env` and fill in the following keys:

```
DB_PATH=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_KEY=<secure-secret-for-jwt>
PORT=3001
EMAIL=<service-email-used-for-outbound-mail>
PW=<app-password-or-mail-password>
```

- `DB_PATH` must be a valid MongoDB connection string.
- `JWT_KEY` is the secret used for signing JSON Web Tokens.
- `PORT` is optional; it defaults to `3001`.

### Running

```bash
npm start
```

The server starts with `nodemon` for local development. You can connect the React frontend (or any HTTP client) to `http://localhost:3001` unless you override the port.

## Project Notes

- Authentication relies on JWT tokens and a secondary TOTP factor generated with Speakeasy.
- Transaction uploads expect CSV exports from banking providers. Antonio Beslic documented the detection of recurring costs, and David Jovic detailed the import flow in `docs/Diplomarbeit_Alvin.pdf`, which contains the full functional description authored by the original project team.

Please retain the original authorship notation when redistributing or presenting this backend.