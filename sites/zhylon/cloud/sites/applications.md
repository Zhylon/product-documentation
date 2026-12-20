# Anwendungen

Erfahre, wie du Laravel-Dienste wie Scheduler, Horizon oder den Wartungsmodus für deine Website einschaltest.


## Überblick

Im Tab **Integrations** einer Website schaltest du diese Dienste mit **Enable** und **Disable**:

| **Integration** | **Was läuft** |
|---|---|
| **Laravel scheduler** | `schedule:run` als Cronjob, jede Minute |
| **Horizon** | `horizon` als Hintergrundprozess |
| **Octane** | `octane:start` als Hintergrundprozess |
| **Reverb** | `reverb:start` als Hintergrundprozess |
| **Pulse** | `pulse:check` als Hintergrundprozess |
| **Inertia SSR** | `inertia:start-ssr` als Hintergrundprozess |
| **Maintenance mode** | `artisan down` und `artisan up` |

Alle Befehle laufen mit der PHP-Version und unter dem Benutzer der Website.

::: tip Hinweis
Installiere das passende Paket vorher selbst in deiner Anwendung. **Zhylon** prüft nicht, ob es vorhanden ist.
:::


## Laravel Scheduler

**Zhylon** legt einen Cronjob an, der jede Minute `schedule:run` ausführt. Beim Abschalten wird er wieder entfernt.


## Wartungsmodus

Im Wartungsmodus ist deine Website für Besucher nicht erreichbar. Beim Einschalten kannst du angeben:

- **HTTP status**: `503`, `410`, `307` oder `304`
- **Bypass secret**: Über `https://example.com/DEIN-SECRET` kannst du die Website trotzdem öffnen. Erlaubt sind bis zu 64 Buchstaben, Ziffern, Binde- und Unterstriche. Dafür brauchst du Laravel 8 oder neuer.
- **Redirect to**: Ein Pfad, auf den Besucher geleitet werden, z. B. `/wartung`

Mit **Change** änderst du die Angaben, mit **Disable** ist die Website wieder erreichbar.


## Laravel Horizon

Beim Beenden erhält Horizon bis zu einer Stunde Zeit, um laufende Jobs abzuschließen.

Damit Horizon nach einem Deployment den neuen Code verwendet, muss der Prozess neu starten.
Beende ihn dafür nach dem Deployment im Tab **Commands** mit `php artisan horizon:terminate`, er startet dann automatisch neu.


## Laravel Octane

Beim Einschalten gibst du den Port und den Server an: Swoole, RoadRunner oder FrankenPHP.
Octane ist nur lokal auf dem Server unter `127.0.0.1` erreichbar.

::: warning Achtung
Nginx leitet die Anfragen nicht automatisch an Octane weiter. Passe dafür die [Nginx-Konfiguration](/cloud/sites/the-basics#nginx-konfiguration) der Website an.
:::


## Laravel Reverb

Beim Einschalten gibst du Host, Port und **Max connections** an. Die Anzahl der Verbindungen wird derzeit nur gespeichert und begrenzt Reverb noch nicht.
Auch für Reverb musst du die Weiterleitung in der [Nginx-Konfiguration](/cloud/sites/the-basics#nginx-konfiguration) selbst einrichten.


## Inertia Server Side Rendering

**Zhylon** startet `inertia:start-ssr` als Hintergrundprozess. Das SSR-Bundle muss vorher gebaut sein, zum Beispiel im [Deploy-Skript](/cloud/sites/deployments#deploy-skript).
In der Oberfläche lässt sich diese Integration derzeit nur einschalten.


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `server:create-schedulers`, `server:delete-schedulers` | Laravel Scheduler ein- und ausschalten |
| `server:create-daemons`, `server:delete-daemons` | Horizon, Octane, Reverb, Pulse und Inertia SSR |
| `site:manage-commands` | Wartungsmodus ein- und ausschalten |
