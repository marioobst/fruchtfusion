# Veröffentlichung – 27. November 2026

Fruchtfusion ist als eigenständiges Projekt auf [fruchtfusion.marioobst.workers.dev](https://fruchtfusion.marioobst.workers.dev/) veröffentlicht. Öffentliches Repository: [marioobst/fruchtfusion](https://github.com/marioobst/fruchtfusion). Spielkarte und strukturierte Spieledaten auf [obst.party](https://obst.party/), zusätzlicher Link im gemeinsamen Footer von obst.party und Gartenwache.

## Build und Veröffentlichung

Cloudflare Worker `fruchtfusion`, Quelle GitHub, Branch `main`, Projektwurzel `/`, Build `npm run check`, Bereitstellung `npx wrangler@4.169.0 deploy`. Vorhandene GitHub-Installation und bestehendes Build-Token verwendet; keine neuen Zugangsdaten im Repository. Vorschau-Builds und Versionsvorschau-URLs sind aus. Workers statt Pages.

Der erste Workers-Build hat die zwölf Tests und Paketprüfung bestanden; erste aktive Version `b16a6de2`. Die nachfolgenden Dokumentations-Commits prüfen zugleich die automatische Veröffentlichung bei GitHub-Änderungen. GitHub Actions hat den vollständigen Quellstand erfolgreich geprüft. Die Spielkarte und die Footeränderungen werden ebenfalls durch die bestehenden GitHub-/Workers-Verbindungen der anderen Projekte veröffentlicht.

## Beobachtete Prüfung

- Zwölf Tests: alle Richtungen, einmaliges Verschmelzen je Zug, Leerfelder, richtige Punkte, wirkungslose Züge ohne Zufall, unveränderliche Ausgangszustände für Rückgängig, Spielende, Erreichen von 2048 und Erhaltung der Fruchtwerte abgesehen vom neuen Stein.
- Lokale Speicherung: genau ein Schlüssel, gültiger Rücklauf, beschädigte Daten verworfen, blockierter Speicher ohne Spielabbruch.
- Veröffentlichungspaket: sechs HTML-Seiten, eine H1 pro Seite, gültige lokale Links, eindeutige SVG-/HTML-IDs, passende Metadaten und genaue CSP-Hashes, alphabetische Teilen-Dienste, identischer Footer, Assetgrenzen und keine Laufzeit-API oder Telemetrie.
- Lokaler Browser: echte Richtungstasten und 32 Tastaturzüge; Rückgängig stellt das komplette vorherige Feld einschließlich IDs, Positionen und Zugzahl wieder her und ist danach verbraucht. Wischgeste bewegt das Spielfeld.
- Live: 31 gültige Tastaturzüge mit 188 Punkten und Birne erreicht. Horizontale Wischgeste erhöht Zugzahl von 31 auf 32. Rückgängig stellt 31 wieder her. Neue Runde lässt sich vor dem Ersetzen abbrechen.
- Live: eingeschaltete Merken-Funktion stellt nach Neuladen dieselben Früchte, 188 Punkte und 31 Züge wieder her. Ausschalten entfernt den Eintrag. Im lokalen Test beginnt nach Opt-out und erneutem Laden eine neue Runde mit zwei Früchten und null Zügen.
- Link-Kopie meldet live Erfolg mit öffentlicher Canonical-Adresse. Keine Browserfehler oder Warnungen im geprüften Ablauf.
- Live-Spiel und sämtliche Informations- und Fehlerseiten bei **320 Pixeln** ohne horizontalen Überlauf, mit richtigem Canonical, OpenGraph-URL und jeweils genau einem Footer.
- Tabletprüfung live bei **768 × 1024**: tatsächliche Breite 768, Dokumentbreite 768, Spielfeld etwa 364 Pixel breit. Desktop bei **1280 × 900**, Handy bei **390 × 844** geprüft und fotografiert.
- Live-Spielkarte auf obst.party öffnet Fruchtfusion, Rückweg öffnet die Übersicht. Gartenwache hat den neuen Footer-Link, der ebenfalls das Spiel öffnet.

## Echte Spielansichten und Grenzen

![Fruchtfusion im Desktop-Browser](screenshot-desktop.jpg)

[Mobile Spielansicht](screenshot-mobile.jpg). Die Screenshots zeigen echte, im integrierten Browser gespielte Runden; die Spielfelder wurden nicht als Mockup aufgebaut.

Die Größenprüfung simuliert Browser-Viewports. Keine Tests auf physischen iOS-/Android-Geräten; native Betriebssystem-Teilen-Dialoge wurden nicht geprüft. Sieg- und Spielende-Regeln wurden automatisiert geprüft, jedoch nicht durch eine vollständige menschlich gespielte Live-Runde bis 2048. Vollständig nichtvisuelle Spielbarkeit wird nicht behauptet.

## Spielnamen und fünftes Spiel – 28. November 2026

Gemeinsamer Footer mit Obstgartenwache, Obst-Fusion, Obst-Rallye, Obstfangen! und OBST ’n PLOPP. Neue öffentliche Pfade werden vom obst-party-Worker bereitgestellt; bisherige Pfade leiten mit HTTP 308 weiter. Bestehende Spielregeln und Speicherkennungen bleiben unverändert. Tests und Veröffentlichungspaket wurden lokal mit npm run check geprüft. Neue Titelmotive sind separat samt Bildprompts dokumentiert.
