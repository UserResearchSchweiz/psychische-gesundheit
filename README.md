# Research-Prototyp · Psychische Gesundheit

Statischer Click-Dummy mit sechs Schritten. Reines HTML, CSS und JavaScript, ohne Framework, externe Bibliotheken oder Backend. Sämtliche Inhalte sind Beispiele und noch kein abgestimmtes Research-Konzept.

## Lokal starten

Voraussetzung: Node.js 22 oder neuer. Eine Installation von Paketen ist nicht nötig.

```sh
npm run dev
```

Öffnen: http://localhost:5173. Änderungen an HTML, CSS, JavaScript und lokalen Assets laden die Seite automatisch neu. Dabei werden flüchtige Auswahlen zurückgesetzt. Automatisches Neuladen ist nur im Entwicklungsserver aktiv, nicht in der Vorschau oder auf GitHub Pages. Ein anderer Port lässt sich mit `PORT=5174 npm run dev` wählen.

## Aufbau

- `index.html`: gemeinsame Seitenstruktur
- `src/steps.js`: Reihenfolge, Texte, Auswahloptionen und Tree-Struktur aller sechs Schritte
- `src/app.js`: Darstellung, Navigation und flüchtige Auswahlzustände
- `src/styles.css`: minimale Grundformatierung
- `scripts/`: lokaler Server und Kopieren der statischen Dateien

Schritttypen: `intro`, `choice` (Einzelauswahl), `tree` (aufklappbare Navigation mit auswählbaren Endpunkten), `complete`. Neue Inhalte lassen sich in `src/steps.js` einsetzen. Jeder Schritt braucht eine eindeutige `id`.

## Navigation und Verhalten

Die Schritte sind über URL-Fragmente direkt erreichbar, zum Beispiel `/#tree-testing`. Vor/Zurück im Browser funktioniert ebenfalls. Die Weiter-Schaltfläche bleibt absichtlich immer verfügbar, damit moderierte Tests Schritte überspringen können.

Auswahlen bleiben während des Seitenbesuchs beim Schrittwechsel erhalten. Neuladen oder «Neu starten» setzt sie zurück. Es gibt keine Speicherung, Analyse, Richtig/Falsch-Bewertung, Ergebnisübermittlung oder Erfassung von Klickpfaden. Falls später Research-Daten gebraucht werden, müssen Erfassung und Einwilligung separat konzipiert werden.

## Statisch veröffentlichen

```sh
npm run build
npm run preview
```

Den Inhalt von `dist/` bei einem beliebigen statischen Hosting hochladen. Relative Asset-Pfade und Hash-Navigation funktionieren auch unter einem Unterverzeichnis, ohne serverseitige Routing-Regeln. Der lokale Server dient nur der Entwicklung. Hosting und Veröffentlichung sind noch nicht eingerichtet.

## Nächste Ausbauschritte

Die sechs Testaufgaben und Texte konkretisieren, danach das Web-Konzept und die Gestaltung ergänzen. Weitere Interaktionstypen können im Renderer in `src/app.js` hinzugefügt werden.

## Selbstcheck

Sieben Schritte: fünf an den Originalablauf angelehnte Stimmungsfragen, Alter und Geschlecht (jeweils auch ohne Angabe). Die Fragen sind redaktionell umformuliert. Die Originalauswertung erfolgt serverseitig und konnte nicht verifiziert werden. Deshalb ist `src/check-result.js` ausdrücklich eine Research-Demo mit drei Handlungsoptionen, keine Nachbildung der klinischen oder originalen Bewertung. Häufige Belastungen und seltene positive Gefühle bestimmen die Demo-Verzweigung; demografische Angaben ändern sie nicht. Vor produktivem Einsatz sind Originalregeln und Ergebnistexte mit dem Betreiber abzustimmen. Keine Speicherung oder Übermittlung der Antworten.

## Website-Konzept (Schritt 5)

Startseitenvariante mit Kampagnenlogo und quadratischem Originalmotiv, Versprechen A, lokal verlinktem Selbstcheck und den sechs Themen aus Einstieg C. Die Menüstruktur ist an die Originalwebsite angelehnt und auf die verfügbaren Prototyp-Inhalte angepasst. Original-Assets aus https://www.wie-gehts-dir.ch/assets/images/logos/logo.svg und https://www.wie-gehts-dir.ch/assets/images/contentImages/kampagne_2026/header/desktop/260818_PMS_WGD_W2_Header-Visual_850x850_D3.png. Nutzung als Research-Referenz; keine externen Tracking-Skripte übernommen.

## Abdeckung der bisherigen Navigation

Alle 18 bisherigen Navigationsangebote sind in der Website-Sidebar zugeordnet. «Meine Psyche stärken» enthält Impulse, Alltagstipps und App; «Verstehen, wie es mir geht» das Emotionen ABC; Selbstcheck bleibt eigenständig und lokal. «Unterstützung finden» enthält Adressen & Angebote; «Ein Gespräch führen» Gesprächstipps und Bänkli. Unter «Psychische Gesundheit fördern» liegen beide Toolkits. «Material finden und einsetzen» enthält Unterrichtsmaterial, Broschüren/Kampagnenmaterial und mehrsprachige Impulse. Alle fünf Kampagnenlinks bleiben unter «Mehr zur Kampagne». Unterpunkte öffnen die Originalangebote in einem neuen Tab; «Überblick» führt zur jeweiligen lokalen Prototypseite.
