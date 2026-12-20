# Datenbanken

Erfahre, wie du auf Servern mit MySQL, MariaDB oder PostgreSQL Datenbanken und Benutzer verwaltest.


## Neue Datenbank erstellen

1. Öffne auf deinem Server den Tab **Databases**.
2. Klicke auf **Add database** und gib einen Namen an.
3. Lege bei Bedarf gleich einen Benutzer mit Zugriff auf diese Datenbank an.

Namen von Datenbanken und Benutzern haben 3 bis 32 Zeichen und beginnen mit einem Buchstaben.
Erlaubt sind Kleinbuchstaben, Ziffern und Unterstriche, aber keine zwei Unterstriche hintereinander und keiner am Ende.

Gibt es auf dem Server bereits Datenbanken, übernimmst du sie mit **Sync**.


## Benutzer

Der Benutzer `zhylon` hat Zugriff auf neue Datenbanken. Verwende für deine Anwendungen trotzdem jeweils einen eigenen Benutzer.

Beim Anlegen mit **Add user** wählst du die Datenbanken aus, auf die der Benutzer zugreifen darf.
Mit **Read only** darf er nur lesen. Diese Einstellung und der Name lassen sich später nicht ändern, das Passwort und die Datenbanken schon.
Das Passwort muss mindestens 8 Zeichen lang sein.


## Backups

::: warning Noch nicht verfügbar
Automatische Datenbank-Backups werden derzeit noch nicht auf dem Server ausgeführt.
:::


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `server:create-databases` | Datenbanken und Benutzer anlegen und ändern |
| `server:delete-databases` | Datenbanken und Benutzer löschen |
