---
title: Export your store
description: Put a self-hosted Amerta store's database and uploaded files into one file with amerta export, to move it to another server or keep a copy.
layout: docs
---

> **Self-hosting only.** This page is for an Amerta you run on your own server. A store on the Amerta platform (amerta.io) is backed up by Amerta, and this command refuses to run in its folder.

`amerta export` writes your whole store to one file: every collection of its database and every uploaded file. Use it to move the store to another server, or to keep a copy before a risky change.

## Run it

In the store's folder on the server (the folder with `package.json` and `.env`):

```bash
npx @amerta-dev/cli export
```

It needs Node.js 22 or newer and the store's packages installed (`npm install`). It does not need `mongodump` or any other database tool: it uses the MongoDB driver the store already has.

The command:

1. reads `DATABASE_URL` from `.env` and copies every collection, with its indexes;
2. adds the files in `public/media` and `public/products`;
3. writes `amerta-export-<database>-<date>.tgz` in the same folder.

To choose the file's name or place:

```bash
npx @amerta-dev/cli export --out /backups/shop.tgz
```

The store can stay running while it is exported. Orders placed during the export may be missing from the file, so for a move, stop the store first.

## What is in the file

| In the file | What it is |
| --- | --- |
| `amerta-export.json` | When it was made, the Amerta version, the database's name, and how many collections, records and files it holds |
| `database/` | One `.bson` and one `.metadata.json` per collection, in the layout `mongodump` writes, so `mongorestore` reads them |
| `public/media/`, `public/products/` | The uploaded files |

Two things are **not** in the file:

- **`.env`.** Copy it yourself. Keep the same `PAYLOAD_SECRET` and `ENCRYPTION_SECRET` on the new server, or links already sent to customers (such as order pages) stop working and keys saved in the admin (such as the Google key) have to be entered again.
- **Files kept in a storage bucket.** When `S3_BUCKET` is set, uploads live in that bucket and stay there. Point the new server at the same bucket.

The file holds customers, orders and password hashes. It is written readable by you only. Keep it private, and out of `public/` and out of git.

## Move it to the Amerta platform

The same file moves the store to a store on the Amerta platform (amerta.io). On any computer that has the file:

```bash
npx @amerta-dev/cli import amerta-export-shop-2026-12-11.tgz
```

1. The first time, your browser opens to connect the computer to your Amerta account.
2. Pick the store to import into. Create one in your account first if you have none.
3. Type the store's address to confirm. The file is sent, checked and put in place, and the command tells you when the store is ready.

What to expect:

- **It replaces the store's content.** Products, orders, customers, pages and settings become those of the export. What the store held is copied first and kept for 14 days; message us from your account to have it put back.
- **Sign-ins keep working.** The people in the export sign in to the admin with the passwords they had. The platform store's own admin keeps their sign-in too.
- **Uploaded files** go into the store's storage. An export made from a store that keeps its files in a bucket has none in it, so its pictures are missing until you add them.
- **Limits apply.** The export has to fit the store's plan (storage, database size, number of products), and the file can be up to 4 GB. For a larger store, message us and we bring it in for you.
- **Only the store's owner** can import into it.
- **Your theme is not part of the file.** It lives in `src/theme`; publish it to the store with `amerta dev` and `amerta publish`, see [Themes on the Amerta platform](/guides/amerta-platform.md).

Keys saved in the old store's admin that were stored encrypted, such as the Google key, have to be entered again.

## Bring it back on another server

On a server with Amerta installed at the same version or a newer one (see [Deployment and updates](/guides/deployment.md)):

```bash
tar -xzf amerta-export-shop-2026-12-11.tgz
mongorestore --uri "mongodb://localhost:27017" --db amerta --drop --dir database
```

- `--db` is the database named in the new server's `DATABASE_URL`. It does not have to match the old name.
- `--drop` replaces collections that already exist in that database. Leave it out for an empty database.
- `tar` puts `public/media` and `public/products` in place when you run it in the store's folder.

Then start the store. Admin users and customers sign in with the passwords they had.
