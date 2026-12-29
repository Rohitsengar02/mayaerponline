# Maya ERP

This repository contains the Flutter app, the Node backend, and the Next.js Web Admin in `mayacollage/webadmin`.

For local Web Admin development, install Node.js 22 or later, run `npm ci` in `mayacollage/webadmin`, configure `DATABASE_URL` and `JWT_SECRET` in a local `.env.local`, and run `npm run dev`. Use `npm run build` and `npm start` for a production build. See [the PostgreSQL design and cutover notes](mayacollage/webadmin/docs/postgresql-admin-design.md) for schema requirements and read-only verification.

Configure deployment credentials on the server. Supply student-data imports and backups through an authorized private channel.

To preview existing records without any risk of changing them, set `POSTGRES_TRANSPORT=neon-http-readonly`, `POSTGRES_READ_ONLY=1` and `CACHE_MODE=memory`. Queries then go to Neon over HTTPS in read-only transactions, and PostgreSQL rejects every write. This also works on networks that block database ports and WebSockets. Behind an HTTPS proxy, start Node with `NODE_USE_ENV_PROXY=1`.
