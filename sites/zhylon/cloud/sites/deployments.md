# Deployments

Erfahre, wie du deinen Code mit **Zhylon** auf den Server bringst und den Ablauf mit einem Deploy-Skript anpasst.


## Überblick

Bei einem Deployment holt **Zhylon** den aktuellen Stand deines Branches und führt dein [Deploy-Skript](#deploy-skript) aus.
Mit **Deploy now** startest du es von Hand.

Unter **Deployments › History** siehst du alle Deployments mit Commit, Autor, Auslöser und Status. Über **Deployment log** öffnest du die Ausgabe.
Pro Website läuft immer nur ein Deployment, weitere warten in der Reihe.

Hängt ein Deployment fest, markierst du es mit **Reset status** als abgebrochen.


## Ablauf

### Ohne Ausfallzeit

Standardmäßig wird jedes Deployment in einem eigenen Ordner vorbereitet:

1. Das Repository wird in ein neues Verzeichnis unter `releases/` geklont, einschließlich Submodulen.
2. Gemeinsame Dateien werden verlinkt. Bei Laravel und Statamic sind das `.env` und `storage`.
3. Dein Deploy-Skript läuft im neuen Release.
4. War alles erfolgreich, zeigt der Link `current` auf das neue Release.
5. PHP-FPM wird automatisch neu geladen.

Schlägt ein Schritt vor dem Umschalten fehl, bleibt das bisherige Release aktiv.

::: warning Achtung
Änderungen an der Datenbank werden dabei nicht zurückgenommen.
Sind Migrationen schon gelaufen, arbeitet das bisherige Release mit der geänderten Datenbank weiter.
:::

Die letzten vier Releases bleiben auf dem Server. Die Anzahl änderst du unter **Settings › General** mit **Releases to keep**.


### Direkt im Ordner der Website

Über die API kannst du eine Website auch mit `zero_downtime_deployments: false` anlegen.
Dann liegt das Repository direkt im Ordner der Website und wird dort aktualisiert. Später lässt sich diese Einstellung nicht mehr ändern.

- Gibt es auf dem Server Änderungen an versionierten Dateien oder einen abweichenden Verlauf, bricht das Deployment ab. Nichts wird überschrieben.
- Schlägt das Deploy-Skript fehl, ist der Code bereits aktualisiert. Der vorherige Commit steht im Log.


## Environment

Die `.env`-Datei bearbeitest du im Tab **Environment**.
**Zhylon** liest sie erst vom Server, wenn du sie anzeigen lässt, und speichert ihren Inhalt nicht.

Beim Speichern kannst du zusätzlich auswählen:

- **Rebuild the config cache afterwards** führt `php artisan config:cache` aus.
- **Restart queue workers afterwards** führt `php artisan queue:restart` aus.

::: tip Hinweis
Gibt es bei einer Laravel-Website noch keine `.env`, wird sie bei der Einrichtung aus der `.env.example` deines Repositories erstellt.
Trage die Zugangsdaten zur Datenbank danach selbst ein, sie werden nicht automatisch ersetzt.
:::


## Deploy-Skript

Das Skript bearbeitest du unter **Deployments › Script** mit **Edit script**.
Es läuft als Benutzer der Website im Verzeichnis des Projekts und bricht beim ersten Fehler ab.

Für PHP-Websites gilt ohne eigenes Skript dieser Standard:

```bash
if [ -f composer.json ]; then
  $ZHYLON_COMPOSER install --no-dev --no-interaction --prefer-dist --optimize-autoloader
fi
if [ -f artisan ]; then
  $ZHYLON_PHP artisan migrate --force
fi
```

Das Klonen, das Umschalten des Releases und das Neuladen von PHP-FPM gehören nicht ins Skript, das übernimmt **Zhylon**.

Frontend-Dateien baust du im Skript selbst, zum Beispiel:

```bash
npm ci
npm run build
```


### Werte aus der .env verwenden

Aktiviere beim Bearbeiten **Load the .env values into the script**, um die Werte aus der `.env` als Variablen zu nutzen:

```bash
echo "${APP_ENV} wird deployed..."
```


### Umgebungsvariablen

Diese Variablen stehen in jedem Deploy-Skript bereit:

| **Variable** | **Beschreibung** |
|---|---|
| `ZHYLON_PHP` | PHP-Binary der Website, z. B. `php8.4` |
| `ZHYLON_PHP_FPM` | Name des PHP-FPM-Dienstes, z. B. `php8.4-fpm` |
| `ZHYLON_COMPOSER` | Composer mit der PHP-Version der Website |
| `ZHYLON_RELEASE_DIRECTORY` | Verzeichnis, in dem das Skript läuft |
| `ZHYLON_SITE_PATH` | Ordner der Website, z. B. `/home/zhylon/example.com` |
| `ZHYLON_SITE_ID` | ID der Website |
| `ZHYLON_SITE_USER` | Benutzer, unter dem das Skript läuft |
| `ZHYLON_SITE_BRANCH` | Branch, der deployed wird |
| `ZHYLON_DEPLOYMENT_ID` | ID des Deployments |
| `ZHYLON_DEPLOY_TYPE` | Auslöser: `api` bei einem Start über die Oberfläche oder API, `deploy-hook` beim Deploy Hook |

Bei Websites ohne PHP sind `ZHYLON_PHP`, `ZHYLON_PHP_FPM` und `ZHYLON_COMPOSER` leer.

So reagierst du zum Beispiel auf den Auslöser:

```bash
if [ "$ZHYLON_DEPLOY_TYPE" = "deploy-hook" ]; then
  echo "Dieses Deployment wurde über den Deploy Hook gestartet."
fi
```

::: warning Hinweis
Verwende für eigene Variablen nicht das Präfix `ZHYLON_`.
:::


## Deployments aus CI starten

Unter **Deployments › Triggers** findest du die **Deploy hook URL** der Website.
Eine `POST`-Anfrage an diese URL startet ein Deployment des eingestellten Branches:

```bash
curl -X POST "$DEPLOY_HOOK_URL"
```

Speichere die URL in deiner CI als Secret. Sie enthält ein Token, und wer sie kennt, kann Deployments starten.
Mit **Regenerate** erzeugst du eine neue URL, die alte funktioniert dann sofort nicht mehr.

::: tip Hinweis
Pro Minute sind höchstens 30 Anfragen möglich. Zusätzliche Parameter werden nicht an das Deploy-Skript übergeben.
:::


## Push to deploy

::: warning Noch nicht verfügbar
Die Einstellung **Push to deploy** gibt es bereits, der Webhook beim Git-Anbieter wird aber noch nicht eingerichtet.
Ein Push startet daher noch kein Deployment. Rufe bis dahin den [Deploy Hook](#deployments-aus-ci-starten) aus deiner CI auf.
:::


## Webhooks nach einem Deployment

Unter **Deployments › Webhooks** hinterlegst du URLs, die nach jedem erfolgreichen oder fehlgeschlagenen Deployment aufgerufen werden.
Übertragen werden der Status, Server und Website sowie Hash, Autor und Nachricht des Commits.
Die URL muss öffentlich erreichbar sein.


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `site:manage-deploys` | Deployments starten, Log ansehen, Skript und Deploy Hook verwalten |
| `site:manage-environment` | `.env` bearbeiten |

::: warning Achtung
Zum Lesen der `.env` genügt die Berechtigung `server:read`.
:::
