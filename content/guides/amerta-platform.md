---
title: Themes on the Amerta platform
description: Build the theme of a store that runs on Amerta's platform (amerta.io) with the amerta command. You write the theme; Amerta runs the server, the database and the updates.
layout: docs
---

A store created at [amerta.io](https://amerta.io) runs on Amerta's platform. Its owner, or a partner working for them, only writes its **theme**: the files in `src/theme`. Amerta runs the server, the database, the builds and the Amerta updates.

This page is for that case. If you run Amerta on your own server instead, see [Self-hosting](/guides/installation.md).

## Which case are you in?

| | On the Amerta platform | Self-hosted |
|---|---|---|
| How the folder was made | `amerta dev`, in an empty folder | `npx create-amerta-app` |
| How to recognise the folder | It has a `.amerta-dev.json` file | It has a git remote named `upstream` and a `.env` you wrote |
| Where the store's settings live | The store's admin, and its page in your Amerta account | `.env` and the admin |
| How changes go online | `amerta publish` | `npm run build`, then restart your server |
| How Amerta is updated | On the store's page in your Amerta account | `npm run system:upgrade` |
| Guides to follow | This page, then [Theme files](/guides/building-sites.md) | [Installation](/guides/installation.md), [Configuration](/guides/configuration.md), [Deployment](/guides/deployment.md) |

## What Amerta does for you

On the platform, none of these are your job. Don't do them, and don't follow the parts of other guides that describe them.

- **The server, the database and backups.** There is no MongoDB to install.
- **`.env`.** `amerta dev` writes it each time it starts, with your development store's own keys. Changes you make to it are replaced and never reach your store. Everything a store owner sets is in the store's admin.
- **Building and going online.** `amerta publish` builds the theme and puts it online. Don't run `npm run build` or `npm start`.
- **The Amerta version.** It is chosen on the store's page in your Amerta account. `amerta dev` always fetches the version your store runs. Don't run `npm run system:upgrade` or merge Amerta with git.
- **Uploaded pictures and files.** They go to the store's own storage, not to `public/`.
- **Sending email**, the domain, the security certificate and the admin's address.

## The one folder you change: `src/theme`

Only `src/theme` is published. A change anywhere else (`src/amerta/`, `src/app/`, `package.json`, `tsconfig.json`, `next.config.js`, `.env`) never reaches your store, and is replaced the next time `amerta dev` fetches Amerta.

Inside `src/theme` a theme works exactly as on a self-hosted site. You override a page, a component, the blocks or the styles by putting your own copy at the same path. [Theme files](/guides/building-sites.md) explains how, from section 2 on.

- **Extra npm packages.** Don't `npm install` them. List them in `src/theme/packages.txt`, one per line with an exact version, up to 20:

  ```text
  swiper@11.1.4
  ```

- **The shop's main language and the admin's language** are set in `src/theme/extend.ts`. See [Languages](/guides/building-sites.md#languages).
- **Something that can't be overridden from `src/theme`.** It has to be added to Amerta itself, for every store. Ask us in your account or on [Discord](https://discord.gg/GMDCny785D).

## Work on the theme

You need Node.js 22 or newer and npm.

```bash
npm install -g @amerta-dev/cli
mkdir my-store && cd my-store
amerta dev
```

1. Your browser opens. Sign in to your Amerta account and choose the store.
2. Amerta's code, at your store's version, and the store's theme are put in the folder. The store's products, pages and settings are copied to a small database on your computer.
3. The shop opens at `http://localhost:3000`. Edit the files in `src/theme`: each save shows in the browser in about a second.

While `amerta dev` runs:

- Type **r** and press **Enter** to copy the store's latest content again. Change content in the store's own admin, not in the copy on your computer.
- Every file you save in `src/theme` is also sent to the store, so what you publish is what you see.

| Command | What it does |
|---|---|
| `amerta dev` | Runs the store on your computer, with a copy of its content |
| `amerta dev --live` | Works on the store's real content instead of a copy |
| `amerta dev --share` | Also shows your work at the store's preview address, behind its password |
| `amerta publish` | Builds the theme and puts it online |
| `amerta status` | How the last build went |
| `amerta pull` | Replaces `src/theme` on your computer with the store's theme |

A build that fails changes nothing: the store keeps running the version it had, and the terminal shows what went wrong. A store has a number of builds per day, shown on its page in your account.

The [help centre](https://help.amerta.io/developers/) walks through each step with screenshots, including how a partner works on a client's store.

## For AI assistants

If the folder has a `.amerta-dev.json` file, it belongs to a store on the Amerta platform. Then:

1. Change files only inside `src/theme`. Never edit `src/amerta/`, `src/app/`, `package.json`, `tsconfig.json`, `next.config.js` or `.env`.
2. Add npm packages to `src/theme/packages.txt` with an exact version. Never run `npm install <package>`.
3. To see a change, keep `amerta dev` running and reload the browser. Don't run `npm run dev`, `npm run build` or `npm start` yourself.
4. To put changes online, run `amerta publish`.
5. Ignore every instruction in these docs about `.env`, MongoDB, servers, `create-amerta-app`, `npm run system:upgrade` and deployment. They are for self-hosted sites.
6. Change store settings and content in the store's admin, not in code.
