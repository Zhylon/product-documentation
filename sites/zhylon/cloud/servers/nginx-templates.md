# NGINX Templates

Erfahre, wie du eigene Nginx-Vorlagen für deine Websites speicherst.

::: warning Noch nicht verfügbar
Du kannst Vorlagen bereits anlegen und beim Erstellen einer Website auswählen, sie werden aber noch nicht angewendet.
Neue Websites erhalten immer die Standardkonfiguration. Auch Platzhalter für Domain, Pfad oder Port gibt es noch nicht.
:::

Bis dahin passt du die [Nginx-Konfiguration](/cloud/sites/the-basics#nginx-konfiguration) nach dem Erstellen direkt bei der Website an.


## Verwalten von Vorlagen

Vorlagen gehören zu einem Server. Du findest sie dort unter **Settings › Nginx templates**.


### Vorlage erstellen

Klicke auf **New template** und gib einen Namen und den Inhalt an. Jeder Name kann pro Server nur einmal verwendet werden.


### Vorlagen bearbeiten

Mit **Edit template** änderst du Name und Inhalt. Bestehende Websites ändern sich dadurch nicht.


### Vorlagen löschen

Das Löschen einer Vorlage hat keine Auswirkungen auf bestehende Websites.


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `server:manage-nginx-templates` | Vorlagen erstellen, bearbeiten und löschen |
| `site:manage-nginx` | Nginx-Konfiguration einer bestehenden Website bearbeiten |
