# Excel CLI - Sticker Template Generator

A TypeScript CLI application that generates pixel-perfect Excel sticker templates using ExcelJS. Designed for printing onto custom sticker paper with exact cell positions, widths, heights, fonts, borders, and embedded images.

## Templates

### Template 1 - Sample Stickers (16 per sheet)
- **Layout**: 2 stickers per row × 8 rows = 16 stickers
- **Features**: Sample type selection with X checkbox, embedded care symbols image
- **Fields**: IAN No., Item Description, FOB Week, Sample Type, Colour, Size, Order No, Country, Carton No, Care Symbols

### Template 2 - Manufacturer Stickers (8 per sheet)
- **Layout**: 2 stickers per row × 4 rows = 8 stickers
- **Fields**: Manufacturer, IAN, Batch, IAN DOP, IAN KL, IAN USA, Theme, Date, Buyer, Weight, Style Total, Style, Quality, Item Description

### Template 3 - Supplier Stickers (8 per sheet)
- **Layout**: 2 stickers per row × 4 rows = 8 stickers
- **Fields**: Supplier, IAN, Batch, IAN DOP, IAN KL, IAN USA, Theme, Date, Buyer, Weight, Styles Total, Style & Colour, Quality, Item Description

## Installation

```bash
npm install
```

## Usage

### Generate a single template

```bash
# Generate Template 1
npx tsx src/index.ts template1 -i input.json -o output/template1.xlsx

# Generate Template 2
npx tsx src/index.ts template2 -i input.json -o output/template2.xlsx

# Generate Template 3
npx tsx src/index.ts template3 -i input.json -o output/template3.xlsx
```

### Generate all templates

```bash
npx tsx src/index.ts generate-all -i combined-input.json -d output/
```

### Using npm scripts

```bash
npm run template1 -- -i input.json -o output/template1.xlsx
npm run template2 -- -i input.json -o output/template2.xlsx
npm run template3 -- -i input.json -o output/template3.xlsx
npm run generate-all -- -i combined-input.json -d output/
```

## Input File Format

### Template 1 Input (sample-template1.json)

```json
{
  "stickers": [
    {
      "ianStyleNo": "12345-ABC-001",
      "itemDescription": "Sample Product",
      "fobWeek": "WK 12",
      "sampleDeliveryDate": "2026-03-15",
      "sampleType": "pp",
      "colour": "Navy Blue",
      "size": "M",
      "orderNo": "ORD-2026-001",
      "country": "Germany",
      "cartonNo": "CTN-001"
    }
  ]
}
```

**Sample Types**: `reference`, `pp`, `sizeset`, `leaflet`, `photo`, `shipment`, `salesmen`

### Template 2 Input (sample-template2.json)

```json
{
  "stickers": [
    {
      "manufacturer": "Manufacturer Co. Ltd",
      "ian": "IAN-123456",
      "batch": "BATCH-2026-001",
      "ianDop": "DOP-789",
      "ianKl": "KL-456",
      "ianUsa": "USA-123",
      "theme": "Spring Collection 2026",
      "date": "2026-03-01",
      "buyer": "John Smith",
      "weight": "250g",
      "styleTotal": "12",
      "style": "Style A",
      "quality": "Premium",
      "itemDescription": "High-quality sample item"
    }
  ]
}
```

### Template 3 Input (sample-template3.json)

```json
{
  "stickers": [
    {
      "supplier": "Supplier Corp.",
      "ian": "IAN-111222",
      "batch": "BATCH-2026-003",
      "ianDop": "DOP-333",
      "ianKl": "KL-444",
      "ianUsa": "USA-555",
      "theme": "Autumn Collection 2026",
      "date": "2026-09-01",
      "buyer": "Mike Johnson",
      "weight": "200g",
      "stylesTotal": "15",
      "styleColour": "Pattern A - Blue",
      "quality": "Premium Plus",
      "itemDescription": "Premium quality textile"
    }
  ]
}
```

### Combined Input for All Templates

```json
{
  "template1": [...],
  "template2": [...],
  "template3": [...]
}
```

## Project Structure

```
excel-cli/
├── src/
│   ├── index.ts                    # CLI entry point
│   ├── config/
│   │   ├── index.ts                # Config exports
│   │   ├── shared.config.ts        # Shared styles, fonts, borders
│   │   ├── template1.config.ts     # Template 1 layout config
│   │   ├── template2.config.ts     # Template 2 layout config
│   │   └── template3.config.ts     # Template 3 layout config
│   ├── generators/
│   │   ├── index.ts                # Generator exports
│   │   ├── template1.generator.ts  # Template 1 generator
│   │   ├── template2.generator.ts  # Template 2 generator
│   │   └── template3.generator.ts  # Template 3 generator
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   └── utils/
│       └── excel-helpers.ts        # Excel utility functions
├── assets/
│   └── care-symbols.png            # Care symbols image for Template 1
├── output/                         # Generated files directory
├── sample-input.json               # Sample input data
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

All template configurations are stored in `src/config/`:

- **shared.config.ts**: Common settings (fonts, borders, alignment, print settings)
- **template1.config.ts**: Template 1 layout (column widths, row heights, merged cells, labels)
- **template2.config.ts**: Template 2 layout
- **template3.config.ts**: Template 3 layout

## Building

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

