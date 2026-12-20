# Benutzer Isolation

Mit der Benutzer-Isolation trennst du Websites auf demselben Server voneinander.


## Überblick

Standardmäßig laufen alle Websites unter dem Benutzer `zhylon`.
Bei einer isolierten Website legt **Zhylon** einen eigenen Linux-Benutzer an. Unter ihm laufen PHP-FPM, Deployments, Befehle und die [Laravel-Dienste](/cloud/sites/applications) der Website.

Das lohnt sich vor allem, wenn auf einem Server Anwendungen liegen, denen du unterschiedlich stark vertraust.
Isolierte Benutzer können weder die Verzeichnisse anderer isolierter Benutzer noch das des Benutzers `zhylon` lesen.


## Isolierte Website anlegen

1. Aktiviere beim [Erstellen der Website](/cloud/sites/the-basics#neue-website-erstellen) die Option **Run as its own Linux user**.
2. Gib unter **Linux user** einen Namen an. Erlaubt sind bis zu 32 Kleinbuchstaben, Ziffern, Binde- und Unterstriche. Der Name muss mit einem Buchstaben beginnen.

Die Dateien liegen dann unter `/home/BENUTZER/example.com`.

::: warning Achtung
Die Isolation legst du beim Erstellen fest. Nachträglich lässt sie sich nicht ein- oder ausschalten.
:::


### Deploy Key

Ein isolierter Benutzer hat keinen Zugriff auf den Git-Schlüssel des Benutzers `zhylon`. Deshalb wird bei der Einrichtung ein eigener Deploy Key erstellt:

1. Kopiere den Schlüssel unter **Settings › Deploy key**.
2. Trage ihn bei deinem Git-Anbieter im Repository ein.
3. Starte das erste Deployment mit **Deploy now**. Erst dann wird dein Repository geklont.


## Sudo-Zugriff

Isolierte Benutzer haben kein Passwort und keine `sudo`-Rechte.
PHP-FPM musst du nicht selbst neu laden, das übernimmt **Zhylon** nach jedem Deployment.


## SSH und SFTP

Du kannst dich auch direkt als isolierter Benutzer verbinden:

1. Füge deinen öffentlichen Schlüssel auf dem Server unter **Settings › SSH keys** hinzu und gib dabei den isolierten Benutzer an.
2. Verbinde dich mit diesem Benutzer per SSH oder mit einem SFTP-Programm wie [FileZilla](https://filezilla-project.org/) oder [Transmit](https://panic.com/transmit/).

```bash
ssh BENUTZER@SERVER_PUBLIC_IP_ADDRESS
```

Mehr dazu findest du unter [SSH-Schlüssel](/cloud/accounts/ssh).
