# Backups

Erfahre, welche Backups für deinen Server geplant sind.

::: warning Noch nicht verfügbar
**Zhylon** führt derzeit noch keine automatischen Backups aus, weder für Datenbanken noch für die Dateien deiner Anwendung.
In der Oberfläche angelegte Backup-Konfigurationen werden gespeichert, sichern aber noch nichts.
Richte bis dahin eigene Backups ein.
:::


## Datenbank-Backups

Geplant sind automatische Backups von Datenbanken nach einem festen Zeitplan, die bei einem Speicheranbieter abgelegt werden.

Bis dahin kannst du eine MySQL- oder MariaDB-Datenbank auf dem Server selbst sichern:

```bash
mysqldump --single-transaction -u BENUTZER -p DATENBANK | gzip > backup.sql.gz
```

Bewahre die Datei nicht nur auf demselben Server auf.


## App-Backups

Auch Backups der Dateien einer Anwendung sind noch nicht verfügbar. Sichere vor allem Daten, die nicht im Git-Repository liegen, z. B. `storage` und `.env`.


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `server:create-backups` | Backup-Konfigurationen anlegen und bearbeiten |
| `server:delete-backups` | Backup-Konfigurationen löschen |
