# Homebase Power Flow

Home-Assistant-Karte: Haus in 3D-Ansicht von Südwest mit PV-Leistung je Teilanlage, Gesamtproduktion, Speicher, Netz und Hausverbrauch. Pulsierende Linien zeigen den Energiefluss.

Das mitgelieferte Haus ist ein **Platzhalter**. `demo/index.html` im Browser öffnen, um die Karte mit Testwerten zu sehen.

## Installation

1. `dist/homebase-power-flow.js` nach `/config/www/` kopieren.
2. Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen:
   URL `/local/homebase-power-flow.js?v=0.3.0`, Typ **JavaScript-Modul**.
   (Der Menüpunkt erscheint nur mit aktiviertem erweitertem Modus im Benutzerprofil.)
3. Browser neu laden und im Dashboard eine manuelle Karte mit dem YAML unten anlegen.

Bei Updates die Versionsnummer hinter `?v=` erhöhen, damit der Browser die neue Datei lädt.

HACS unterstützt nur öffentliche Repositories.

## Konfiguration

Dashboard bearbeiten → Karte hinzufügen → **Homebase Power Flow**. Alle Sensoren lassen sich im visuellen Editor auswählen. Teilanlagen ohne Sensor werden nicht beschriftet.

Dasselbe als YAML (Entity-IDs sind Beispiele):

```yaml
type: custom:homebase-power-flow
house_svg: /local/haus.svg
roof1:   { entity: sensor.BEISPIEL_dach_1 }
roof2:   { entity: sensor.BEISPIEL_dach_2 }
south:   { entity: sensor.BEISPIEL_sued }
west:    { entity: sensor.BEISPIEL_west }
balcony: { entity: sensor.BEISPIEL_balkon }
energy_today:
  entity: sensor.BEISPIEL_pv_ertrag_heute        # weitere mit entity_2 bis entity_4, werden summiert
today:                      # Badges rechts oben, jeder Eintrag ist optional
  home_energy: sensor.BEISPIEL_verbrauch_heute
  import_energy: sensor.BEISPIEL_netzbezug_heute
  export_energy: sensor.BEISPIEL_einspeisung_heute
battery:
  power: sensor.BEISPIEL_batterie_leistung
  positive: discharge       # Standard: Laden ist negativ. Sonst: charge
  soc: sensor.BEISPIEL_batterie_soc
grid:
  power: sensor.BEISPIEL_netz_leistung
  positive: import          # Standard: Einspeisung ist negativ. Sonst: export
home:
  entity: sensor.BEISPIEL_hausverbrauch           # Phasen mit entity_2, entity_3, werden summiert
```

| Option | Bedeutung | Standard |
|---|---|---|
| `title` | Text über der Gesamtproduktion | `PV gesamt` |
| `threshold` | Unter diesem Wert (W) stehen die Linien still | `20` |
| `<teilanlage>.name` | Beschriftung | z. B. `Dach 1` |
| `<teilanlage>.max` | Leistung (W), bei der die Module voll hell sind | `2000` |
| `energy_today` | Sensoren für den heutigen Ertrag (Wh/kWh/MWh) | – |
| `house_svg` | Eigene Hauszeichnung | Beispielhaus |

Statt `power` gehen auch getrennte Sensoren: `charge`/`discharge` beim Speicher, `import`/`export` beim Netz.

Für Zeichnungen mit anderen Plätzen gibt es die reine YAML-Schreibweise `pv: [{ slot, name, entity, max }]`.

W, kW und MW werden anhand der Einheit umgerechnet. Fehlt ein PV-Wert, steht dort „–“ und unter der Summe steht „Leistung unvollständig“.

## Eigene Hauszeichnung

Die Karte sucht im SVG nach diesen IDs (`<slot>` = `roof1`, `roof2`, `south`, `west`, `balcony`, `battery`, `grid`, `home`):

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
