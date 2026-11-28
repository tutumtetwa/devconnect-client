# DevConnect (client)

A minimal message board: post your name and a message, and see everyone else's posts. This is the React front end; the API lives in [devconnect-server](https://github.com/tutumtetwa/devconnect-server) (Express + MongoDB).

## Run locally

```bash
cp .env.example .env        # point REACT_APP_API_BASE at the server
npm install
npm start                   # http://localhost:3000
```

Start the server first (`npm start` in devconnect-server, port 5050 by default).

## Scripts

| Command | What it does |
|---|---|
| `npm start` | Dev server with hot reload |
| `npm run build` | Production build in `build/` |
| `npm test` | Jest test runner |

## Stack

React 19 · Axios · Create React App

## License

MIT
