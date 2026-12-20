# Zhylon Produktdokumentation

Die Guides aller Zhylon-Produkte, gebaut mit [VitePress](https://vitepress.dev). Ein Repo, pro Domain
eine eigene Seite:

| Seite | Adresse | Inhalt |
|---|---|---|
| `sites/sitealarm` | https://docs.sitealarm.app | Sitealarm im Hauptverzeichnis |
| `sites/zhylon` | https://docs.zhylon.net | Produktübersicht und alle Produkte ohne eigene Domain, z. B. `/cloud/` |

Die API-Referenzen liegen in einem eigenen Repo.

## Lokal starten

Benötigt Node.js 22 oder neuer.

```bash
npm install
npm run dev:sitealarm
npm run dev:zhylon
```

Nach Änderungen in `shared/products.ts` oder an der ersten Überschrift einer Seite den Server neu starten.

## Bauen und prüfen

```bash
npm run build:sitealarm   # nach builds/sitealarm
npm run build:zhylon      # nach builds/zhylon
npm run build             # beide
npm run check             # nach dem Bauen: alte Sitealarm-URLs, Links, Sprungmarken, externe Dateien
npm run preview:zhylon    # gebaute Seite ansehen, ebenso preview:sitealarm
```

`builds/` liegt nicht in Git. Der Build bricht bei toten Links ab, `npm run check` prüft zusätzlich
die Sprungmarken.

## Aufbau

| Pfad | Zweck |
|---|---|
| `sites/<seite>/` | Texte. Deutsch im Hauptverzeichnis, Englisch unter `en/` |
| `sites/<seite>/.vitepress/config.ts` | Titel, Favicon und Navigation der Domain |
| `shared/products.ts` | **Ein Eintrag pro Produkt:** Pfad, Akzentfarbe, Sidebar, Links |
| `shared/config.ts` | Gemeinsame Config: Sidebar, Canonical, hreflang, Sitemap, Suche |
| `shared/labels.ts` | Texte der Oberfläche |
| `shared/theme/` | Gemeinsames Theme. `tokens.css` enthält die Tokens aus DESIGN.md (DECISION-013) |
| `scripts/` | Prüfungen. `baseline/sitealarm.json` hält die URLs und Sprungmarken von vor dem Umzug fest |

### API-Referenz verlinken

In `shared/products.ts` beim Produkt `apiReference` auf die URL setzen. Der Link erscheint dann in der
Sidebar und im Footer. Solange der Wert leer ist, wird nichts angezeigt.

## Neues Produkt ohne eigene Domain

Beispiel Captcha unter `docs.zhylon.net/captcha/`:

1. Ordner `sites/zhylon/captcha/` mit den Texten anlegen, die Startseite heißt `index.md`.
2. Eintrag in `products` in `shared/products.ts` ergänzen:
   ```ts
   {
     id: 'captcha',
     name: 'Zhylon Captcha',
     site: 'zhylon',
     base: '/captcha/',
     accent: 'captcha',
     website: 'https://captcha.zhylon.net',
     tagline: { de: 'Schutz vor Bots.', en: 'Bot protection.' },
     sidebar: [{ title: { de: 'Allgemein', en: 'General' }, folder: 'general/', pages: ['', 'install'] }]
   }
   ```

Übersicht, Produktmenü, Sidebar, Suche und Sitemap entstehen daraus. Die Namen in der Sidebar kommen aus
der ersten Überschrift jeder Seite. Eine neue Akzentfarbe zuerst in DESIGN.md aufnehmen, dann in
`shared/theme/tokens.css` und im Typ `accent` ergänzen.

Englisch ist optional: Übersetzungen kommen nach `sites/zhylon/en/captcha/`. Fehlt eine Seite, führt der
Sprachwechsel zur nächsthöheren vorhandenen englischen Seite.

## Neues Produkt mit eigener Domain

Beispiel CodAPI unter `docs.codapi.de`:

1. Domain in `hosts` in `shared/products.ts` eintragen: `codapi: 'https://docs.codapi.de'`.
2. Eintrag in `products` mit `site: 'codapi'` und `base: '/'` ergänzen.
3. Ordner `sites/codapi/` anlegen, am einfachsten nach dem Vorbild von `sites/sitealarm/`:
   - `.vitepress/config.ts` mit `id: 'codapi'`, Titel, Favicon und Navigation
   - `.vitepress/theme/index.ts` unverändert kopieren
   - `index.md`, `en/index.md` und die Texte, Bilder nach `public/`
4. In `package.json` die Befehle `dev:codapi`, `build:codapi` und `preview:codapi` ergänzen und
   `build:codapi` an `build` anhängen.
5. Die Domain in `hosts` in `scripts/check-links.mjs` eintragen.

## Regeln für Texte

- **Dateien und Überschriften von Sitealarm nicht umbenennen.** Die Seiten sind bei Google indexiert, und
  Sprungmarken entstehen aus den Überschriften. `npm run check:urls` meldet Abweichungen.
- Interne Links innerhalb eines Produkts unter `docs.zhylon.net` enthalten den Produktpfad, z. B.
  `/cloud/servers/ssh`.
- Seiten unter `en/`, die keine echte Übersetzung sind, bekommen `translation: false` im Frontmatter. Dann
  entsteht kein hreflang.
- Keine Dateien von fremden Servern einbinden. Bilder gehören nach `sites/<seite>/public/`.
