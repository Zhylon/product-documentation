# Monitoring

Erfahre, welche Überwachungen du für deinen Server anlegen kannst.

::: warning Noch nicht verfügbar
Du kannst Überwachungen bereits anlegen, sie werden aber noch nicht auf dem Server ausgeführt.
**Zhylon** prüft die Werte also noch nicht und verschickt keine E-Mails.
Verlasse dich bis dahin nicht auf diese Warnungen.
:::

Für die Überwachung von Websites gibt es [Sitealarm](https://sitealarm.app).


## Metriken

| **Metrik** | **Schwellwert** |
|---|---|
| CPU-Auslastung | Durchschnittliche Systemlast (Load Average), `0` bis `1000` |
| Speicherplatz | Prozent |
| Belegter Arbeitsspeicher | Prozent |
| Freier Arbeitsspeicher | Prozent |


## Überwachung anlegen

1. Öffne auf deinem Server den Tab **Monitoring** und klicke auf **New monitor**.
2. Wähle unter **Metric** die Metrik aus.
3. Lege fest, ob der Wert mindestens (**at least**) oder höchstens (**at most**) dem Schwellwert entsprechen soll.
4. Gib den Schwellwert unter **Threshold** ein.
5. Gib unter **For minutes** an, wie lange die Bedingung erfüllt sein muss. Möglich sind 1 bis 60 Minuten.
6. Trage unter **Notify email** die E-Mail-Adresse für Benachrichtigungen ein.

::: tip Hinweis
Pro Überwachung ist nur eine E-Mail-Adresse möglich. Für mehrere Personen kannst du eine Verteilerliste verwenden, z. B. `team@example.com`.
:::


## Berechtigungen

| **Berechtigung** | **Erlaubt** |
|---|---|
| `server:create-monitors` | Überwachungen anlegen |
| `server:delete-monitors` | Überwachungen löschen |
