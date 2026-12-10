# Obst-Fusion

**Eine kleine Pause. Eine große Frucht.** Ein liebevoll gestaltetes Verschiebe-Puzzle von Mario & Aik nach dem bekannten 2048-Prinzip.

- Spiel: [obst.party/fruchtfusion](https://obst.party/obst-fusion/)
- Spieleübersicht: [obst.party](https://obst.party/)
- Repository: [marioobst/fruchtfusion](https://github.com/marioobst/fruchtfusion)
- Hosting: ausschließlich **Cloudflare Workers**, automatische Veröffentlichung aus GitHub.

![Obst-Fusion im Desktop-Browser](docs/screenshot-desktop.jpg)

[Mobile Spielansicht](docs/screenshot-mobile.jpg)

## Spielen

Wische über das vier mal vier Felder große Fruchtfeld, nutze die großen Richtungstasten oder fokussiere das Feld und drücke die Pfeiltasten beziehungsweise W A S D. Alle Früchte bewegen sich in die gewählte Richtung. Zwei gleiche Früchte verschmelzen zur nächsten. Der neue Zahlenwert zählt zu den Punkten; jede Frucht kann höchstens einmal pro Zug verschmelzen.

Nach jedem gültigen Zug erscheint eine Kirsche (Wert 2, Wahrscheinlichkeit 90 %) oder Erdbeere (Wert 4, 10 %) auf einem freien Feld. Wirkungslose Züge erzeugen keine neuen Früchte und erhöhen die Zugzahl nicht. Die Wassermelone mit Wert 2048 ist das erste Ziel; danach darf weitergespielt werden. Ohne freie Züge endet die Runde.

„Ein Zug zurück“ stellt das gesamte Spielfeld, Punkte und Zugzahl vor dem letzten gültigen Zug wieder her. Danach ist dieser Rückgängig-Schritt verbraucht. Der Bestwert bleibt erhalten. Eine neue Runde ersetzt eine bereits gespielte Runde erst nach ausdrücklicher Bestätigung. Es gibt kein Zeitlimit, keine Accounts und keine öffentliche Bestenliste.

Die elf Werte: Kirschen 2, Erdbeere 4, Zitrone 8, Orange 16, Birne 32, Apfel 64, Pfirsich 128, Trauben 256, Ananas 512, Kokosnuss 1024, Wassermelone 2048. Noch höhere Werte bleiben mit dem Melonenmotiv sichtbar. Alle Früchte tragen auch einen Zahlenwert; Farbe allein ist nicht nötig.

## Lokal entwickeln

Node.js 22 oder neuer, für die lokale Vorschau zusätzlich Python 3. Keine npm-Abhängigkeiten und keine Laufzeit-Bibliothek erforderlich.

```sh
npm run check
npm run preview
```

Vorschau: `http://127.0.0.1:8793/fruchtfusion`. Nach Änderungen erneut bauen und neu laden. Der lokale Server bildet saubere HTML-Routen, 404 und Sicherheitsheader nach.

```text
engine.mjs         Unveränderliche Spielzüge, Verschmelzungen, Zufall, Validierung
engine.test.mjs    Tests der Regeln, Richtungen, Massenbilanz und Spielende
storage.mjs        Ein einziger validierter, freiwilliger lokaler Speichereintrag
storage.test.mjs   Speicherzustände, beschädigte Daten und blockierter Speicher
fruits.mjs         Elf eigene skalierbare SVG-Fruchtillustrationen
app.mjs           Bedienung, Wischgesten, Animation, Rückgängig und lokaler Klang
site.mjs          Dialoge und Teilen-Menü
game.html         Spieloberfläche
style.css         Responsive Gestaltung für Handy, Tablet und Desktop
pages.mjs         Impressum, Datenschutz, Mario & Aik, Quellen
footer.mjs/css    Gemeinsamer Footer der obst.party-Spielhalle
build.mjs         Erzeugt dist/, Metadaten, Sitemap und CSP-Hashes
check.mjs         Prüft das vollständige Veröffentlichungspaket
assets/           Eigenes Titelmotiv und bereits vorhandene Mario-&-Aik-Motive
docs/             Bildherkunft und Veröffentlichung
```

`dist/` wird erzeugt und gehört nicht ins Repository. Der Checkout ist vom obst.party-Repository und den anderen Spiele-Repositories getrennt.

## Automatische Veröffentlichung

Cloudflare Workers mit dem GitHub-Repository verbinden. Worker-Name `fruchtfusion`, Produktionsbranch `main`, Stammverzeichnis `/`, Build-Befehl `npm run check`, Bereitstellungsbefehl `npx wrangler@4.169.0 deploy`. Vorschau-Builds bleiben aus; `wrangler.jsonc` deaktiviert Versionsvorschau-URLs und deaktiviert die öffentliche workers.dev-Spieladresse. Beobachtbarkeit ist für diesen statischen Worker deaktiviert.

`npm run check` prüft zuerst die Spielregeln und Speicherung, erzeugt dann die Website und prüft Metadaten, lokale Links, SVG-IDs, Sicherheitsrichtlinien, gemeinsame Footer und Assetgrößen. Nur nach erfolgreichem Build wird veröffentlicht. GitHub Actions führt dieselben Prüfungen bei Pushes und Pull Requests aus. Keine Tokens oder Zugangsdaten ins Repository schreiben. Keine Cloudflare-Pages-Veröffentlichung verwenden.

## Datenschutz und Bedienung

Das Spiel rechnet lokal. Keine Cookies, Tracker, Analyse-Beacons, externe Schriften, Spielserver-API oder KI-API. Ton ist zunächst aus und entsteht nach Aktivierung lokal mit Web Audio. Weniger Bewegung folgt der Systemeinstellung und kann für die Sitzung gewählt werden.

Runde und Bestwert bleiben zunächst nur im Arbeitsspeicher und werden beim Verlassen verworfen. Erst „Runde und Bestwert auf diesem Gerät merken“ speichert den einen Schlüssel `fruchtfusion-save-v1`. Er enthält nur Formatversion, aktuelle Früchte und interne Spielstein-Nummern, Punkte, Zugzahl, Bestwert und den bereits gezeigten Melonenerfolg. Keine Namen, Besucher- oder Gerätekennung. Keine Übertragung. Der letzte Rückgängig-Schritt wird nicht gespeichert. Abschalten oder Löschen entfernt den Eintrag. Speicherfehler werden abgefangen und lassen das Spiel weiterlaufen.

Alle Seiten besitzen Teilen mit Bluesky, Facebook, Telegram, WhatsApp und X in alphabetischer Reihenfolge sowie Link kopieren, E-Mail und Geräte-Teilen. Verwendet wird die öffentliche Canonical-Adresse ohne Query oder Fragment, ohne Punkte oder Spielstand. Die sozialen Dienste werden erst beim bewussten Öffnen eines Links kontaktiert.

Eigene Informationsseiten erklären das tatsächliche Speicherverhalten, Cloudflare-Hosting und Verantwortlichkeit. Der gemeinsame Footer funktioniert ohne JavaScript. Die Illustrationen von Mario und Aik sind erfundene Spielszenen aus der Gartenwache-Serie; sie versprechen keine Mehrspielermodi. Die Tastatursteuerung und die Funktion „Spielfeld vorlesen“ bieten alternative Zugänge; eine vollständig nichtvisuelle Spielbarkeit wird nicht behauptet.

## Quellen und Rechte

Untersuchte Vorlage: [Gabriele Cirullis 2048](https://github.com/gabrielecirulli/2048), dort [MIT mit Copyright 2014 Gabriele Cirulli](https://github.com/gabrielecirulli/2048/blob/master/LICENSE.txt). Die Vorlage nennt 1024, Samings 2048 und Threes als Vorgeschichte. Obst-Fusion folgt dem Spielprinzip, übernimmt daraus jedoch keine Code-, Bild- oder Audiodateien. Engine, UI, SVG-Früchte, Animation und Speicherung wurden eigenständig implementiert.

Eigener Code und technische Dokumentation: [MIT](LICENSE). Künstlerische Rasterbilder und persönlichkeitsbezogene Motive: [gesonderte Hinweise](ASSET-LICENSE.md). Eigenes Titelmotiv: integriertes Imagegen; genaue Herkunft und Prompt: [docs/ART.md](docs/ART.md).

Mario gibt Idee, Richtung und Gestaltung vor und übernimmt die Verantwortung; Aik unterstützt Recherche, Text, Bilder und Code. Impressum, Datenschutz und Mario & Aik orientieren sich an Marios vorgegebenen mishmash.work-Seiten, angepasst an dieses Spiel. Öffentlich dokumentiert werden Quellcode und Veröffentlichungen, keine Besucher oder Spielrunden. Keine automatischen Nachrichten an andere Entwickler.

## Geprüfter Stand

Zwölf Regel- und Speichertests bestanden. Browser-Vorschau mit echten Richtungstasten, 32 Tastaturzügen, Rückgängig-Vergleich des vollständigen Felds, Wischgeste, Speicherung über Neuladen, Opt-out und Link-Kopie geprüft. Keine Browserfehler oder Warnungen im geprüften Ablauf. Responsive Gestaltung für Handy, Tablet und Desktop; die Informationsseiten tragen denselben Footer. Native Betriebssystem-Teilen-Dialoge und physische Mobilgeräte wurden nicht getestet.

Veröffentlicht und live geprüft. Details, Prüfgrenzen und echte Spielansichten stehen in [docs/RELEASE.md](docs/RELEASE.md). Die Spielkarte auf obst.party und der gemeinsame Footer verbinden alle drei Spiele.


## Öffentliche Adressen seit 28. November 2026

Die Spiele sind unter https://obst.party/obstfangen, https://obst.party/gartenwache, https://obst.party/obst-fusion und https://obst.party/obst-rallye erreichbar. Auch Impressum, Datenschutz, Quellen, Bilder und Teilen-Adressen des jeweiligen Spiels liegen unter seinem Pfad.

Der Worker `obst-party` ist der öffentliche Einstieg und ruft die drei eigenständigen Spiele über interne Cloudflare Service Bindings auf. Die Spiele behalten ihre eigenen Repositories und automatischen Workers Builds; Aktualisierungen benötigen keinen neuen Build der Spielhalle. Alle vier Wrangler-Konfigurationen setzen `workers_dev: false` und `preview_urls: false`. Es werden keine öffentlichen Ersatzadressen oder externen Proxy-Fetches verwendet.

Spielstände verwenden denselben Ursprung obst.party und getrennte lokale Schlüssel je Spiel. Zuvor unter einer alten Worker-Adresse gespeicherte Daten werden durch den Ursprungswechsel nicht automatisch übertragen. Die Merken-Funktionen bleiben freiwillig. Ein neues Spiel erhält künftig ebenfalls einen obst.party-Pfad und einen ausschließlich intern erreichbaren Worker.

## Neuer Spielname – 28. November 2026

Auf Marios Wunsch beginnen alle Spiele mit „Obst“. Fruchtfusion heißt jetzt **Obst-Fusion**. Die öffentliche Adresse ist https://obst.party/obst-fusion. Der frühere Pfad `/fruchtfusion` und seine Unterseiten werden durch den obst-party-Worker dauerhaft mit HTTP 308 weitergeleitet. Das Repository und der interne Worker heißen weiterhin `fruchtfusion`; bestehende lokale Speicherschlüssel bleiben unverändert, damit gemerkte Fortschritte auf obst.party erhalten bleiben.

Navigation, Titel, OpenGraph und Teile-Links verwenden den neuen Namen und Pfad. Ein neues Titelmotiv liegt als separate Datei vor: [Prompt und Herkunft](docs/RENAME-ART.md). Die 2048-Spielregeln bleiben gleich. Der gemeinsame Footer ergänzt OBST ’n PLOPP. Öffentliche workers.dev-Adressen und Versionsvorschauen bleiben deaktiviert.

## Kontakt und Datenschutz – 10. Dezember 2026

Impressum und Datenschutz verwenden Marios neue Autorenglück-Zustellanschrift und `party@marioobst.com`; die persönliche Telefonnummer ist entfernt. Das Impressum enthält ein kleines Formular mit freiwilligem Namen sowie E-Mail und Nachricht als Pflichtfeldern. `contact-form.mjs`, `contact.js` und `contact.css` liegen eigenständig in diesem Repository (bei Obstgartenwache unter `src/`). Der Build übernimmt sie und erlaubt über die CSP ausschließlich Formularübermittlungen zum eigenen Ursprung.

Der öffentliche obst-party-Worker verarbeitet den POST unter dem Spielpfad über seine gemeinsame Kontaktfunktion; der private Spiele-Worker benötigt kein eigenes E-Mail-Binding. Lokale Spielzustände, freiwillige Speicherschlüssel und Toneinstellungen bleiben unverändert. Mario hat die gemeinsame Veröffentlichung mit dem Portal und dessen eingeschränktem E-Mail-/Rate-Limit-Binding am 10. Dezember 2026 freigegeben.
