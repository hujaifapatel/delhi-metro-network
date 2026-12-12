# Delhi Metro map

An unofficial Delhi Metro map and route planner. It installs on phones and laptops and works offline.

**Live app:** https://hujaifapatel.github.io/delhi-metro-network/

- Real track layout for every open line, plus Rapid Metro Gurgaon and the Noida Aqua Line
- Routes with changes, estimated time and DMRC fare
- Station search in English and Hindi, including older station names

## Install

Open the live page and press **Install app**. On iPhone or iPad, use Share, then Add to Home Screen.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Updating

Everything is static. After changing any file, change `VERSION` in `sw.js` so installed copies pick up the update.

## Data and credits

Not affiliated with DMRC. Times are estimates. Network checked on 12 December 2026.

- Track and station positions: © OpenStreetMap contributors, available under the [ODbL](https://www.openstreetmap.org/copyright)
- Opening dates and layouts: Wikipedia, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Font: Anek Devanagari by Ek Type, under the [SIL Open Font License](https://openfontlicense.org/)
