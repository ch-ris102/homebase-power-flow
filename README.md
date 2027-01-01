# Homebase Power Flow

Home-Assistant-Karte: Haus in 3D-Ansicht von Südwest mit PV-Leistung je Teilanlage, Gesamtproduktion, Speicher, Netz und Hausverbrauch. Pulsierende Linien zeigen den Energiefluss.

Die Hauszeichnung ist in der Karten-Datei eingebaut. `haus/vorschau.html` im Browser öffnen, um die Karte mit Testwerten zu sehen.

## Installation über HACS

HACS unterstützt nur öffentliche Repositories.

1. HACS → ⋮ → **Benutzerdefinierte Repositories**
2. Repository `https://github.com/ch-ris102/homebase-power-flow`, Typ **Dashboard**, hinzufügen
3. **Homebase Power Flow** öffnen → Herunterladen → Browser neu laden

Eine früher von Hand angelegte Ressource `/local/homebase-power-flow.js` vorher löschen, sonst wird die Karte doppelt geladen.

## Installation von Hand

`dist/homebase-power-flow.js` nach `/config/www/` kopieren und als Dashboard-Ressource `/local/homebase-power-flow.js?v=0.8.0` (Typ **JavaScript-Modul**) eintragen. Bei Updates die Zahl hinter `?v=` erhöhen.

## Konfiguration

Dashboard bearbeiten → Karte hinzufügen → **Homebase Power Flow**. Alle Sensoren lassen sich im visuellen Editor auswählen. Teilanlagen ohne Sensor werden nicht beschriftet.

Dasselbe als YAML (Entity-IDs sind Beispiele):

```yaml
type: custom:homebase-power-flow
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
ev:                         # optional: E-Auto mit Wallbox
  soc: sensor.BEISPIEL_auto_soc
  mode: select.BEISPIEL_lademodus
  power: sensor.BEISPIEL_wallbox_leistung         # optional, für den Energiefluss zum Auto
```

| Option | Bedeutung | Standard |
|---|---|---|
| `title` | Text über der Gesamtproduktion | `PV gesamt` |
| `threshold` | Unter diesem Wert (W) stehen die Linien still | `20` |
| `<teilanlage>.name` | Beschriftung | z. B. `Dach 1` |
| `<teilanlage>.max` | Leistung (W), bei der die Module voll hell sind | `2000` |
| `battery.low` / `battery.critical` | Ladestand (%), unter dem der Speicher orange bzw. rot wird | `30` / `15` |
| `ev.name` | Beschriftung des Autos | `E-Auto` |
| `ev.mode_control` | Schalter oder Auswahl zum Ändern, falls `ev.mode` nur ein Anzeige-Sensor ist | – |
| `ev.low` / `ev.critical` | Ladestand (%), unter dem die Anzeige orange bzw. rot wird | `30` / `15` |
| `energy_today` | Sensoren für den heutigen Ertrag (Wh/kWh/MWh) | – |
| `lite` | `true`: sparsame Animation für schwache Geräte wie den Echo Show | `false` |
| `house_svg` | Pfad zu einer anderen Hauszeichnung | eingebaute Zeichnung |

Statt `power` gehen auch getrennte Sensoren: `charge`/`discharge` beim Speicher, `import`/`export` beim Netz.

Für Zeichnungen mit anderen Plätzen gibt es die reine YAML-Schreibweise `pv: [{ slot, name, entity, max }]`.

W, kW und MW werden anhand der Einheit umgerechnet. Fehlt ein PV-Wert, steht dort „–“ und unter der Summe steht „Leistung unvollständig“.

## E-Auto und Wallbox

Auto, Einfahrt und Wallbox erscheinen auf der Westseite, aber nur, wenn im Abschnitt `ev` etwas eingetragen ist. Dafür ist eine zweite Hauszeichnung (`haus/haus-ev.svg`) eingebaut. Liefert der Ladestand-Sensor keinen Wert (`unavailable`, `unknown`) und lädt nichts, gilt das Auto als nicht angesteckt: Dann ist nur die Wallbox zu sehen. Ohne Ladeleistung bleibt das Ladekabel ohne Animation.

Ein gemeinsames Badge zeigt Ladestand, Ladeleistung und darunter den Modus. Antippen des Modus:

- **Auswahl** (`select`, `input_select`): Menü mit allen Modi
- **Schalter** (`switch`, `input_boolean`): schaltet sofort um
- **Anzeige-Sensor** ohne `mode_control`: öffnet nur die Details

## Eigene Hauszeichnung

Die Karte sucht im SVG nach diesen IDs (`<slot>` = `roof1`, `roof2`, `south`, `west`, `balcony`, `battery`, `grid`, `home`):

- `label-<slot>`: `<circle>`, dessen Mittelpunkt die Position der Beschriftung ist
- `flow-<slot>`: `<path>` des Energieflusses. PV: zum Wechselrichter gezeichnet, alle anderen: vom Wechselrichter weg
- `soc` mit `soc-1` bis `soc-5` und `<text id="soc-text">`: Ladestandsanzeige (optional)
- `label-ev`, `flow-ev`, `ev-car` mit `ev-soc-1` bis `ev-soc-5`: E-Auto (optional)
- `panel-<slot>`: Gruppe mit den Modulen (`class="module"`)

`tools/generate-house.mjs` erzeugt das Haus aus Maßen in Metern.

## Zeichnung ändern

Maße und Positionen stehen in `haus/generate.mjs`, danach `npm run build`. Das neutrale Beispielhaus liegt in `examples/haus-beispiel.svg`.

## Entwicklung

`npm run build` zeichnet das Haus und erzeugt `dist/` und die Vorschauseiten, `npm test` prüft die Logik. Für ein Update die Version in `src/card.js` und `package.json` erhöhen, bauen und auf `main` pushen. HACS folgt ohne GitHub-Releases dem Hauptzweig.
