![A4 QR Sticker Sheet Generator](img/105x99-gen-qrcode-216.jpg)
Генеруйте стікери для інвентаризації, використовуючи самоклейний папір для ТТН (А4, 105х99 мм)

# QR2A4 — Offline A4 Datamatrix & QR Sticker Sheet Generator

**QR2A4** is a lightweight, offline-capable web application for generating print-ready PDF sheets of **QR, Micro QR, and Data Matrix** stickers formatted for standard A4 paper.

Demo:

[QR2A4](https://slovjinika.github.io/QR2A4/)
![QR2A4](img/Screenshot_2026-12-10-11-40-48-73_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)


[Stickers](https://slovjinika.github.io/QR2A4/stickers.html)
![Stickers](img/IMG_20261218_224025.jpg)

[ProstoQR](https://slovjinika.github.io/QR2A4/prostoQR.html)
![Generator QR](img/Screenshot_2026-12-17-11-56-45-66_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)

## ✨ Features

* **Works Completely Offline:** Runs locally in your browser with zero server dependencies — ideal for air-gapped environments, warehouses, or unstable internet connections.
* **Multiple 2D Barcode Formats:** Supports standard **QR Code**, compact **Micro QR**, and **Data Matrix** codes for small labels and industrial marking.
* **Custom Data Input:** Easily generate single or bulk codes from your text, serial numbers, or links.
* **Flexible Grids & Presets:** Choose from ready-to-use sticker layout presets or configure custom rows, columns, and margins for A4 sheets.
* **Live Print Preview:** Navigate through generated pages and toggle between *Fit to Screen* and *100% Actual Size* views.
* **Print Calibration:** Built-in tools to ensure physical dimensions match your sticker paper accurately.
* **Private Client-Side PDF Export:** Generates clean, print-ready PDFs directly on your device without sending any sensitive data over the network.

## 🖨️ Printing Tips

To ensure the stickers align properly with your physical A4 label sheets:
1. Open the generated PDF file.
2. In your printer settings, set **Scale** to **100% / Actual Size**.
3. Make sure options like *"Fit to page"* or *"Shrink to fit"* are **disabled**.

## 🛠️ Tech Stack

* HTML5 / CSS3
* Vanilla JavaScript (100% client-side, offline-ready)

## A4 sticker sheet generator (6 stickers per sheet — 105×99 mm blocks)

Short README — generates printable PDF for self-adhesive paper with 6 sticker blocks (block size 105×99 mm) containing QR and numeric label.

Requirements
- Python 3.8+
- qrcode, pillow
Install:
```bash
python -m pip install qrcode[pil] pillow
```

What it does
- Produces A4 PDF (300 DPI) for self-adhesive sheets with 6 blocks (each block 105×99 mm), each block contains 4 stickers (2×2) sized 42×38 mm.
- Generates QR codes and centered 8-digit numeric labels.
- Minimizes internal paddings, increases QR size, shifts bottom row up 10 mm for printer alignment.

Quick setup
1. Place a font and set FONT_PATH in the script (fallback to PIL default if not found).
2. Edit START_NUM / END_NUM as needed.
3. Run:
```bash
python3 105x99-gen-qrcode-24.py
```
Output: print/labels_a4.pdf

![image](img/demo-pdf.png)

Notes
- Adjust QR_SCALE_FACTOR or TEXT_ZONE_RATIO to change QR/text balance.
- Margins and BOTTOM_ROW_SHIFT_MM tuned for typical printers — tweak if needed.

