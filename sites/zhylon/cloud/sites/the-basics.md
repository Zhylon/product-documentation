# Grundlagen

Erfahre, wie du auf deinem **Zhylon**-Server Websites anlegst, mit einem Git-Repository verbindest und verwaltest.


## Neue Website erstellen

Öffne deinen Server, wechsle in den Tab **Sites** und klicke auf **New site**. Diese Angaben kannst du machen:

| **Feld** | **Bedeutung** |
|---|---|
| **Domain** | Die Hauptdomain der Website, z. B. `example.com`. Jede Domain kann pro Server nur einmal verwendet werden. |
| **Project type** | Art der Anwendung, siehe [Projekt-Typen](#projekt-typen). |
| **PHP version** | Eine der auf dem Server [installierten PHP-Versionen](/cloud/servers/php). Ohne Auswahl gilt die Version des Servers. |
| **Web directory** | Das öffentlich erreichbare Verzeichnis, standardmäßig `/public`. |
| **Root directory** | Unterordner des Projekts im Repository, falls die Anwendung nicht im Hauptverzeichnis liegt. |
| **www redirect** | Weiterleitung zwischen `www` und der Domain, siehe [Weiterleitung von www](#weiterleitung-von-www). |
| **Allow wildcard subdomains** | Die Website antwortet auch auf beliebige Subdomains, z. B. `*.example.com`. |
| **Run as its own Linux user** | Die Website läuft unter einem eigenen Benutzer, siehe [Benutzer Isolation](/cloud/sites/user-isolation). |
| **Git provider**, **Repository**, **Branch** | Woher der Code kommt, siehe [Git-Repository](#git-repository). |
| **Install Composer dependencies** | Führt bei der Einrichtung `composer install` aus, wenn es eine `composer.json` gibt. |

Ohne Repository zeigt die Website zunächst eine Platzhalterseite.


### Projekt-Typen

Der Projekt-Typ bestimmt, wie Nginx die Website ausliefert:

- **PHP**: Laravel, Symfony, PHP und eigene Projekte laufen über PHP-FPM.
- **Statisch**: Static HTML liefert nur Dateien aus.
- **Proxy**: Bei Next.js und Nuxt.js leitet Nginx die Anfragen an den Port deiner Anwendung weiter (**App port**, standardmäßig `3000`).

::: warning Noch nicht verfügbar
WordPress, phpMyAdmin und Statamic stehen zur Auswahl, werden aber noch nicht automatisch installiert.
Die Website wird dann als normale PHP-Website eingerichtet.
Eine ausgewählte [Nginx-Vorlage](/cloud/servers/nginx-templates) wird gespeichert, aber noch nicht angewendet.
:::


### Weiterleitung von www

Mit der Einstellung **Automatic** gilt:

- Bei einer Hauptdomain wie `example.com` wird `www.example.com` auf `example.com` weitergeleitet.
- Bei einer Subdomain wie `app.example.com` gibt es keine Weiterleitung.

Du kannst die Richtung auch umkehren oder die Weiterleitung abschalten. Bei aktivierten Wildcard-Subdomains gibt es keine `www`-Weiterleitung.


## Git-Repository

Unterstützt werden GitHub, GitLab, Bitbucket, selbst gehostetes GitLab und andere Git-Server:

- Bei GitHub, GitLab und Bitbucket gibst du das Repository als `benutzername/repository` an.
- Bei selbst gehosteten Servern gibst du die vollständige Git-URL an, z. B. `git@git.example.com:projekt/repo.git`.

Anbieter, Repository und Branch änderst du später unter **Settings › General** mit **Change repository**.


### Deploy Key

Mit einem Deploy Key erhält dein Server nur Zugriff auf ein einzelnes Repository:

1. Öffne bei der Website **Settings › Deploy key** und klicke auf **Create key**.
2. Kopiere den öffentlichen Schlüssel.
3. Trage ihn bei deinem Git-Anbieter im Repository als Deploy Key mit Lesezugriff ein.

Der private Schlüssel bleibt auf dem Server. Um einen Schlüssel zu ersetzen, lösche ihn zuerst und erstelle dann einen neuen.

Bei [isolierten Websites](/cloud/sites/user-isolation#deploy-key) wird der Schlüssel bereits bei der Einrichtung erstellt.


## Domains

Unter **Domains** verwaltest du die Hauptdomain und weitere Domains einer Website.
Über **DNS records** siehst du, welche Einträge du bei deinem DNS-Anbieter setzen musst, damit die Domain auf deinen Server zeigt.

Wenn du eine andere Domain mit **Make primary** zur Hauptdomain machst, bleibt der Ordner der Website auf dem Server gleich.

Solange noch kein gültiges Zertifikat aktiv ist, verwendet Nginx für HTTPS ein selbst signiertes Platzhalter-Zertifikat.
Browser zeigen dafür eine Warnung an. Sobald ein Zertifikat aktiv ist, wird HTTP automatisch auf HTTPS weitergeleitet.


## Nginx-Konfiguration

Die Konfiguration einer Website besteht aus zwei Teilen:

- Der gemeinsame Teil für alle Domains, zu bearbeiten unter **Settings › Nginx**.
- Eine Datei pro Domain, zu bearbeiten unter **Domains** mit **Edit Nginx config**.

Beim Speichern prüft **Zhylon** die Konfiguration mit `nginx -t`. Ist sie fehlerhaft, bleibt die bisherige Datei aktiv.

::: tip Hinweis
Die Datei einer Domain wird neu geschrieben, wenn sich die Domain, ihr Zertifikat oder das Webverzeichnis ändert. Eigene Änderungen gehen dabei verloren.
Lege eigene Regeln besser als `.conf`-Datei im Ordner `server/` der Website unter `/etc/nginx/zhylon-conf/` ab.
Den genauen Pfad findest du am Anfang der Konfiguration unter **Settings › Nginx**.
:::


### Schutz vor nicht konfigurierten Domains

Anfragen an Domains, die auf deinem Server nicht eingerichtet sind, beantwortet Nginx mit dem Statuscode `444`.
Die Verbindung wird dabei ohne Antwort geschlossen.


## PHP-Version ändern

Unter **Settings › General** kannst du mit **Edit** eine andere installierte PHP-Version auswählen.
Prüfe vorher, ob die Erweiterungen, die deine Anwendung braucht, für die neue Version installiert sind.

Verwende im [Deploy-Skript](/cloud/sites/deployments#deploy-skript) die Variable `$ZHYLON_PHP` statt einer festen Version. Dann musst du es beim Wechsel nicht anpassen.


## Logs

Unter **Logs** siehst du drei Logdateien der Website:

- **Application**: `storage/logs/laravel.log`
- **Nginx access**: Zugriffe auf die Website
- **Nginx error**: Fehlermeldungen von Nginx

Angezeigt werden höchstens die letzten 512 KB. Mit **Clear** leerst du die ausgewählte Datei auf dem Server.

::: tip Hinweis
Laravel-Logs im Format `daily` werden hier nicht angezeigt, weil sie in Dateien mit Datum im Namen liegen.
:::


### Logrotate

Für die Dateien in `storage/logs` richtet **Zhylon** automatisch Logrotate ein.
Sie werden wöchentlich oder ab 100 MB rotiert und komprimiert, zwei ältere Dateien bleiben erhalten.
Komprimierte Dateien kannst du auf dem Server mit `zcat` lesen.


## Website löschen

Unter **Settings › General** entfernst du mit **Delete** die Website samt Dateien und Nginx-Konfiguration vom Server.
Das lässt sich nicht rückgängig machen.


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `site:create` | Websites erstellen und ihre Einstellungen ändern |
| `site:delete` | Websites löschen |
| `site:manage-project` | Repository und Branch ändern |
| `site:manage-deploys` | Deploy Key verwalten |
| `site:manage-nginx` | Nginx-Konfiguration der Website bearbeiten |
| `server:manage-logs` | Logs ansehen und leeren |
