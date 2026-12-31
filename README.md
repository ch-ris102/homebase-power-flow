# Homebase Power Flow

Home-Assistant-Karte: Haus in 3D-Ansicht von Südwest mit PV-Leistung je Teilanlage, Gesamtproduktion, Speicher, Netz und Hausverbrauch. Pulsierende Linien zeigen den Energiefluss.

Das mitgelieferte Haus ist ein **Platzhalter**. `demo/index.html` im Browser öffnen, um die Karte mit Testwerten zu sehen.

## Installation

1. `dist/homebase-power-flow.js` nach `/config/www/` kopieren.
2. Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen:
   URL `/local/homebase-power-flow.js?v=0.1.1`, Typ **JavaScript-Modul**.
   (Der Menüpunkt erscheint nur mit aktiviertem erweitertem Modus im Benutzerprofil.)
3. Browser neu laden und im Dashboard eine manuelle Karte mit dem YAML unten anlegen.

Bei Updates die Versionsnummer hinter `?v=` erhöhen, damit der Browser die neue Datei lädt.

HACS unterstützt nur öffentliche Repositories.

## Konfiguration

Die Entity-IDs sind Beispiele und müssen ersetzt werden.

```yaml
type: custom:homebase-power-flow
pv:
  - { slot: roof1,   name: Dach 1,    entity: sensor.BEISPIEL_dach_1 }
  - { slot: roof2,   name: Dach 2,    entity: sensor.BEISPIEL_dach_2 }
  - { slot: south,   name: Südseite,  entity: sensor.BEISPIEL_sued }
  - { slot: west,    name: Westseite, entity: sensor.BEISPIEL_west }
  - { slot: balcony, name: Balkon,    entity: sensor.BEISPIEL_balkon }
battery:
  power: sensor.BEISPIEL_batterie_leistung
  positive: charge          # was bedeutet ein positiver Wert? charge | discharge
  soc: sensor.BEISPIEL_batterie_soc
grid:
  power: sensor.BEISPIEL_netz_leistung
  positive: import          # import | export
home:
  entity: sensor.BEISPIEL_hausverbrauch   # oder Liste, z. B. drei Phasen
energy_today: sensor.BEISPIEL_pv_ertrag_heute   # oder Liste, wird summiert
```

| Option | Bedeutung | Standard |
|---|---|---|
| `title` | Text über der Gesamtproduktion | `PV gesamt` |
| `threshold` | Unter diesem Wert (W) stehen die Linien still | `20` |
| `pv[].max` | Leistung (W), bei der die Module voll hell sind | `2000` |
| `energy_today` | Sensor oder Liste für den heutigen Ertrag (Wh/kWh/MWh), steht unter der Gesamtleistung | – |
| `house_svg` | Eigene Hauszeichnung, z. B. `/local/haus.svg` | Platzhalter |

Statt `power` und `positive` gehen auch getrennte Sensoren: `charge`/`discharge` beim Speicher, `import`/`export` beim Netz.

W, kW und MW werden anhand der Einheit umgerechnet. Fehlt ein PV-Wert, steht dort „–“ und die Summe ist als „unvollständig“ markiert.

## Eigene Hauszeichnung

Die Karte sucht im SVG nach diesen IDs (`<slot>` = `pv[].slot`, `battery`, `grid`, `home`):

- `label-<slot>`: `<circle>`, dessen Mittelpunkt die Position der Beschriftung ist
- `flow-<slot>`: `<path>` des Energieflusses. PV: zum Wechselrichter gezeichnet, alle anderen: vom Wechselrichter weg
- `panel-<slot>`: Gruppe mit den Modulen (`class="module"`)

`tools/generate-house.mjs` erzeugt das Haus aus Maßen in Metern.

## Zeichnung des eigenen Hauses

`haus/haus.svg` nach `/config/www/` kopieren und in der Karte `house_svg: /local/haus.svg` setzen. Vorschau: `haus/vorschau.html`.
Maße und Positionen stehen in `haus/generate.mjs`; danach `npm run haus && npm run build`.

**Vor einem Wechsel auf „öffentlich“:** Der Ordner `haus/` bleibt auch nach dem Löschen in der Git-Historie. Für HACS deshalb ein neues Repo ohne diesen Ordner und ohne Historie anlegen.

## Entwicklung

`npm run house` zeichnet das Haus, `npm run build` erzeugt `dist/` und `demo/`, `npm test` prüft die Logik.
