# CornerGO POS

CornerGO POS is the desktop checkout application for a Chilean grocery store. Cashiers can look up products, split a payment across methods, take card payments through a Transbank terminal and print electronic receipts on Epson thermal printers.

## From checkout to receipt

```mermaid
sequenceDiagram
    participant UI as Vue checkout
    participant API as CornerGO API
    participant Main as Electron main process
    participant Terminal as Transbank terminal
    UI->>API: Request current receipt number
    API-->>UI: Folio
    UI->>Main: Send payment amount and folio
    Main->>Terminal: Request card sale
    Terminal-->>Main: Payment result
    Main-->>UI: Notify checkout
    UI->>API: Generate receipt
    API-->>UI: Receipt and signed stamp
    UI->>Main: Print receipt with PDF417 barcode
```

This example follows an integrated card payment. The folio links the terminal request to the receipt. Cash payments use a separate path that opens the cash drawer.

## Where the work happens

| Component | Responsibility |
| --- | --- |
| [Checkout page](src/pages/_pos.vue) and [Pinia store](src/stores/pos.js) | Manage the basket, payments, change and receipt data |
| [Preload script](src-electron/electron-preload.js) | Expose Electron messaging to the Vue interface through `contextBridge` |
| [Main process](src-electron/electron-main.js) | Route device requests and react to USB connections and disconnections |
| [Transbank integration](src-electron/transbank.js) | Wrap the terminal SDK for sales, refunds, totals and end-of-day closing |
| [Printer integration](src-electron/printer.js) | Format ESC/POS receipts, render the barcode and control the cash drawer |

CornerGO API handles persistence and receipt signing. CornerGO Haulmer handles scheduled document synchronization.

## Development requirements

Use Node.js 22.24+ (22.x) or 24.x. The Vue application and Electron process have separate npm lockfiles.

**Demo limitations:** The desktop app checks for an authorized workstation at startup. A complete checkout also needs a configured API, store data and compatible hardware. There is no bundled simulator. Keep live payment terminals and fiscal credentials separate from interview demonstrations.

## Install the dependencies

```bash
npm ci
npm ci --prefix src-electron
```

### Start Electron on an authorized workstation

```bash
npm run elec
```

### Build the app for production

```bash
npm run build
```

### Compile without packaging or connecting hardware

```bash
npx quasar build -m electron --skip-pkg
```

The [Quasar configuration](quasar.config.js) selects Electron Builder and the Linux AppImage target. Review [the API endpoint](src/boot/axios.js) before running the application against a development backend.
