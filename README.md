# depgraph — System Dependency Graph

Visualisasi interaktif graf dependensi paket npm. Dibangun dengan **React 19 + Vite + Tailwind CSS v4**.

## Fitur

- **Interactive Graph Canvas** — drag, zoom, pan menggunakan React Flow; layout otomatis via Dagre
- **Node Detail Panel** — sidebar slide-in: info paket, daftar dependensi langsung, dan paket yang bergantung padanya
- **Search & Filter** — cari paket by nama; filter by status (Healthy / Outdated / Vulnerable) dan tipe (Prod / Dev)
- **Cycle Detector** — deteksi circular dependency otomatis (DFS); node siklus di-highlight merah dengan badge `↺ cycle`
- **Import Lock File** — drag-drop `package-lock.json` (npm v2/v3) untuk generate graph dari proyek nyata

## Stack

| Layer | Library |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Graph | `@xyflow/react` (React Flow v12) |
| Layout | `@dagrejs/dagre` |
| Icons | `lucide-react` |
| Font | JetBrains Mono + DM Sans |

## Cara Menjalankan

### Install dependensi

```bash
npm install
```

### Development server (HMR)

```bash
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

### Production build

```bash
npm run build
```

Output tersimpan di folder `dist/`.

### Preview build lokal

```bash
npm run preview
```

## Struktur Proyek

```
src/
├── data/mockGraph.js          # 20 paket contoh (Next.js project)
├── utils/parseLockFile.js     # Parser package-lock.json v2/v3
├── hooks/
│   ├── useCycleDetect.js      # Deteksi siklus (DFS)
│   └── useGraphData.js        # Dagre layout + filter overlay
└── components/
    ├── graph/
    │   ├── GraphCanvas.jsx    # React Flow canvas
    │   ├── PackageNode.jsx    # Custom node component
    │   └── DependencyEdge.jsx # Custom edge component
    ├── panels/
    │   ├── DetailPanel.jsx    # Sidebar kanan
    │   └── ImportModal.jsx    # Modal upload lock file
    ├── Toolbar.jsx            # Top bar
    └── StatusBar.jsx          # Bottom stats bar
```
