Restaurant app with a Rails API, Vite React UI, and PostgreSQL.

## Run With Docker
 _Requires Docker_
 
This is the recommended way to run the project. You only need Docker installed.

```sh
git clone https://github.com/mohammedalhaq/restaurant-app.git
cd restaurant-app
docker compose up --build
```

Then open:

```text
http://localhost:5173
```

The Rails API runs on `http://localhost:3000`, and the UI proxies API requests to it.

To stop the app:

```sh
docker compose down
```

To reset the database too:

```sh
docker compose down -v
```

## Alternate Local Setup

Use this path if you already have the app dependencies installed locally.

Requirements:

- Ruby `3.4.1`
- Rails `~> 8.1.3`
- Node `^20.19.0 || >=22.12.0`
- PostgreSQL

Start PostgreSQL, then run the API:

```sh
cd restaurant-api
bundle install
bin/rails db:prepare
bin/rails server
```

In another terminal, run the UI:

```sh
cd restaurant-ui
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```
