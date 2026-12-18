# Developing care_excalidraw_fe

This guide is for developers. For what the plugin does in CARE, see [README.md](README.md). For the saved data format, see [SCHEMA.md](SCHEMA.md).

## CARE compatibility

Each branch supports a line of CARE releases; see CARE's plug versioning model in care_fe's `plugs-versioning.md`:

- `care-3.0`: CARE 3.0.
- `care-3.1`: CARE 3.1 and later.
- `main`, the default branch, always matches the newest version branch, now `care-3.1`. The app store shows the README from `main`. Push changes to both: `git push origin care-3.1 care-3.1:main`.

The plugin is a CARE micro-frontend built with [Module Federation](https://github.com/originjs/vite-plugin-federation). CARE loads its `manifest` at runtime from `remoteEntry.js`.

The plugin shares these modules with CARE: `react`, `react-dom`, `react-i18next`, `@tanstack/react-query`, `@tanstack/react-router` and `sonner`. It navigates with CARE's router: `useNavigate` opens a drawing and `useBlocker` guards unsaved changes. Since CARE 3.1 no longer shares raviger, the plugin doesn't use it.

## How it plugs into CARE

- **Drawings tab.** `encounterFileTabs.drawings` adds the tab to CARE's Files tab. CARE renders that tab for encounters and for patients. It lists the drawings attached to the encounter or patient (`src/components/EncounterFileDrawingsTab.tsx`).
- **Editor routes.** The manifest `routes` open the Excalidraw editor (`src/pages/ExcalidrawEditor.tsx`) at:
  - `/facility/:facilityId/patient/:patientId/encounter/:encounterId/drawing/:drawingId`
  - `/facility/:facilityId/patient/:patientId/drawing/:drawingId`
  - `/patient/:patientId/drawing/:drawingId`
- **Storage.** Drawings are CARE meta artifacts (`/api/v1/meta_artifacts/`) with `object_type: "drawing"`. See [SCHEMA.md](SCHEMA.md).
- **Permissions.** The tab lists drawings for users with `can_view_clinical_data`, or `can_read_encounter_clinical_data` on an encounter. Creating one needs `can_write_encounter_clinical_data` on an active encounter, or `can_write_patient` for a patient.
- **Text.** English strings are in `public/locale/en.json`. CARE loads `<origin>/locale/<lng>.json` into the namespace named by `frontend.name` in `care.json` (`care_excalidraw_fe`), which `src/hooks/use-translation.ts` reads.

## Tech stack

- React 19 and TypeScript
- Vite 6 with `@originjs/vite-plugin-federation`
- `@excalidraw/excalidraw`
- Tailwind CSS v4, scoped to `.care-excalidraw-container`, with CareUI-style components (Base UI)

## Development

```bash
git clone https://github.com/ohcnetwork/care_excalidraw_fe
cd care_excalidraw_fe
git checkout care-3.1
npm install
npm run dev
```

`npm run dev` builds the plugin in watch mode and serves the build at `http://localhost:4173`. The federation entry is `http://localhost:4173/assets/remoteEntry.js`. Set `PORT` to use another port, or run `portless` to serve it at a stable `https://….localhost` URL.

Other scripts: `npm run build` (type check and production build), `npm run lint`, `npm run preview`.

### Connect it to a local CARE

1. Run CARE 3.1 or later locally.
2. In CARE, go to **Admin → Apps** and add a configuration with the slug `care-excalidraw` and this meta:

   ```json
   {
     "url": "http://localhost:4173/assets/remoteEntry.js",
     "name": "care_excalidraw_fe",
     "plug": "care_excalidraw_fe"
   }
   ```

3. Reload CARE and open an encounter's **Files → Drawings**.

Chrome's Local Network Access checks block a CARE served from a public `https` address from loading a plugin from `localhost`. Use a local CARE, or serve the plugin from a public address.

## App store and deployment

`care.json` at the root of `care-3.1` lists the plugin in the CARE app store. Cloudflare Pages builds every push and serves each branch at its own address:

- `care-3.1`: `https://care-3-1.care-excalidraw.pages.dev`. `care.json` points its `frontend.url` and `icon` here.
- `care-3.0`: `https://care-3-0.care-excalidraw.pages.dev`, for CARE 3.0 sites.
- `main`: `https://care-excalidraw.pages.dev`, which follows the newest version branch.

The README is the app store's product page, and CARE shows it on the app's page. Keep every link and image in it absolute. Store screenshots in `docs/screenshots/`.

## License

MIT
