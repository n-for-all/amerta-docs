---
title: Deployment and updates
description: Build and run an Amerta site in production, and update it to a newer Amerta version.
layout: docs
---

> **Self-hosting only.** This page is for running Amerta on your own server. For a store on the Amerta platform (amerta.io), skip it: see [Themes on the Amerta platform](/guides/amerta-platform.md).

This guide covers two jobs: running a site on a server, and pulling newer Amerta code into a site that already runs.

## Before you build

On the server you need Node.js, npm, git and a MongoDB database the server can reach. See [Installation](/guides/installation.md#requirements).

Create `.env` on the server with production values. At least set `DATABASE_URL`, `PAYLOAD_SECRET`, `ENCRYPTION_SECRET`, `NEXT_PUBLIC_SERVER_URL` (the public `https://` URL, no trailing slash) and matching `REVALIDATION_KEY` and `NEXT_PRIVATE_REVALIDATION_KEY`. [Configuration](/guides/configuration.md) lists every variable.

Set `NEXT_PUBLIC_SERVER_URL` before the first build. If it is missing, the build asks for it and writes a **new** `.env`, replacing the old one.

## Build

```bash
npm run build
```

This runs three steps:

1. **`prebuild`** runs [`check-env.js`](https://github.com/n-for-all/amerta/blob/main/check-env.js), which checks that `.env` exists and has `NEXT_PUBLIC_SERVER_URL`.
2. **`next build`** builds the site with `NODE_ENV=production`. [`next.config.js`](https://github.com/n-for-all/amerta/blob/main/next.config.js) sets `output: "standalone"`, so Next.js writes a self-contained server to `.next/standalone/`, including the `node_modules` it needs and a copy of `.env`. TypeScript errors don't stop a production build (`typescript.ignoreBuildErrors` is on for production builds).
3. **`copyfiles`** copies `.next/static` into `.next/standalone/.next/` and `public/` into `.next/standalone/`, so the standalone server can serve them.

Next.js builds `NEXT_PUBLIC_` variables into the code. When you change `.env`, build again.

`npm run build:local` is a variant for testing a production build on your machine. It sets `NEXT_PUBLIC_SERVER_URL` to `http://localhost:3000`, turns on source maps (`NODE_ALLOW_SOURCE_MAPS=true`) and skips the `.env` check.

## Run

```bash
npm start
```

This runs `node .next/standalone/server.js`. The server listens on port `3000` unless you set `PORT`, and on all network interfaces unless you set `HOSTNAME`. Set both in the shell or your process manager, not in `.env`:

```bash
PORT=4000 npm start
```

Put a reverse proxy (for example nginx) in front of it for HTTPS, and keep it running with a process manager of your choice.

The first start against an empty database creates the default store, sales channel, currencies, countries and email templates. Then open `/admin` and create the first admin user, as in [Installation](/guides/installation.md#create-the-first-admin-user).

### Uploaded files

Uploads are stored on disk, not in the database: site media in `public/media` and product images in `public/products`, in the project folder (also when the server runs from `.next/standalone`). They are not in git. Back them up, and copy them when you move a site to another server. [`amerta export`](/guides/export.md) puts them and the database in one file.

## Updating to a newer Amerta

A project made with `create-amerta-app` has a git remote named `upstream` that points at Amerta, and its `main` branch starts from Amerta's history. Updating merges Amerta's `main` into your site, like merging any other branch. Check the remote with:

```bash
git remote -v
```

If `upstream` is missing (for example, the project was copied without git), the upgrade script can't run.

### Run the upgrade

Commit your work first. Git won't merge over uncommitted changes to files that Amerta also changed.

```bash
git add -A && git commit -m "Site changes"
npm run system:upgrade
```

`system:upgrade` runs these commands in order, and stops at the first one that fails:

| Step | Command | What it does |
|---|---|---|
| 1 | `git fetch upstream` | Downloads Amerta's latest commits. Nothing in your project changes yet. |
| 2 | `git merge --no-edit upstream/main` | Merges Amerta's `main` into your current branch, with the default merge message. |
| 3 | `npm install` | Installs any new or updated dependencies. |
| 4 | `npm run build` | Builds the site, including the `.env` check. |
| 5 | `npm start` | Prints `✅ Update Complete!` and starts the production server in the foreground. |

If your server runs the site under a process manager, run steps 1 to 4 by hand and then restart the site through the manager, instead of letting the script start a second server.

### What the merge does with your files

- **Files in `src/theme/`** never conflict, because Amerta has no such folder.
- **Amerta files you didn't change** take Amerta's new version.
- **Amerta files you overrode in your theme** keep your copy. Amerta's changes to the original don't reach it. [Theme files](/guides/building-sites.md#4-getting-amerta-updates) shows how to see what changed in the original.
- **Amerta files you edited directly** are merged by git. If Amerta changed the same lines, the merge stops with a conflict.

This is why site changes belong in `src/theme/`. A site that never edits `src/amerta/`, `src/app/` or `tsconfig.json` gets clean merges. See [Project structure](/guides/project-structure.md#what-a-site-should-never-edit).

### Resolving merge conflicts

When the merge stops, the script stops too: nothing is installed or built, and the running site is not touched.

1. List the conflicting files:

   ```bash
   git status
   ```

2. Fix each file:
   - **`src/payload-types.ts`**: generated. Take either version, then regenerate it after the merge with `npm run generate:types`.
   - **`src/app/(payload)/admin/importMap.js`**: generated. Take either version, then run `npm run generate:importmap`. Don't edit it by hand.
   - **An Amerta file you edited**: usually take Amerta's version (`git checkout --theirs <file>`) and move your change into `src/theme/` as an override.
   - **Any other file**: edit it to keep the lines you need and remove the conflict markers.
3. Mark the files as resolved and finish the merge:

   ```bash
   git add -A
   git commit --no-edit
   ```

4. Run the rest of the upgrade:

   ```bash
   npm install && npm run build && npm start
   ```

To give up and return to the state before the merge, run `git merge --abort`.
