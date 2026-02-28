import { SPACER_WIDTH } from './shared.config';

// Template 1 configuration - Sample stickers (16 per sheet)
export const Template1Config = {
    // Maximum number of stickers per sheet
    maxStickers: 16,

    // Stickers per row (2 columns: left and right)
    stickersPerRow: 2,

    // Number of rows each sticker block occupies
    rowsPerSticker: 27,

    // Starting rows for each sticker row (8 rows of stickers)
    stickerStartRows: [1, 28, 55, 82, 109, 136, 163, 190],

    // Column widths (1-indexed)
    columnWidths: {
        1: SPACER_WIDTH,   // A - spacer
        2: SPACER_WIDTH,   // B - spacer
        3: 15,             // C - label column
        4: 13,             // D - data
        5: 5,              // E - data/checkbox
        6: 13,             // F - data
        7: 5,              // G - data/checkbox
        8: SPACER_WIDTH,   // H - spacer
        9: SPACER_WIDTH,   // I - spacer
        10: SPACER_WIDTH,  // J - spacer
        11: 15,            // K - label column (right sticker)
        12: 13,            // L - data
        13: 5,             // M - data/checkbox
        14: 13,            // N - data
        15: 5,             // O - data/checkbox
        16: SPACER_WIDTH,  // P - spacer
        17: SPACER_WIDTH,  // Q - spacer
    } as { [key: number]: number },

    // Left sticker column mappings
    leftSticker: {
        labelCol: 3,        // C
        dataStartCol: 4,    // D
        dataCheckCol1: 5,   // E
        dataCol2: 6,        // F
        dataCheckCol2: 7,   // G
    },

    // Right sticker column mappings
    rightSticker: {
        labelCol: 11,       // K
        dataStartCol: 12,   // L
        dataCheckCol1: 13,  // M
        dataCol2: 14,       // N
        dataCheckCol2: 15,  // O
    },

    // Row heights relative to sticker start (0-indexed offset)
    // Row 0 = spacer row, actual content starts at offset 2
    rowHeights: {
        0: 5,    // Spacer row
        2: 15,   // IAN No. Style No.
        3: 16,   // Item Description
        4: 16,   // FOB Week / Sample Delivery Date
        5: 15,   // Type of Sample row 1
        6: 15,   // Type of Sample row 2
        7: 15,   // Type of Sample row 3
        8: 15,   // Type of Sample row 4
        9: 15,   // Type of Sample row 5
        10: 15,  // Type of Sample row 6
        11: 15,  // Functional Wear
        12: 15,  // Colour
        13: 15,  // Size
        14: 20,  // Order No (larger)
        17: 15,  // Country
        18: 15,  // ...
        19: 15,  // ...
        20: 15,  // ...
        21: 15,  // ...
        22: 15,  // ...
        23: 15,  // ...
        24: 15,  // ...
        25: 15,  // Care Symbols
    } as { [key: number]: number },

    // Sample type options with their checkbox column positions
    sampleTypes: {
        reference: { row: 5, checkCol: 'E' },
        pp: { row: 5, checkCol: 'G' },
        sizeset: { row: 6, checkCol: 'E' },
        leaflet: { row: 6, checkCol: 'G' },
        photo: { row: 7, checkCol: 'E' },
        shipment: { row: 7, checkCol: 'G' },
        salesmen: { row: 10, checkCol: 'E' },
    } as { [key: string]: { row: number; checkCol: string } },

    // Fixed labels
    labels: {
        ianStyleNo: 'IAN No. Style No. :',
        itemDescription: 'Item Description:',
        fobWeek: 'FOB Week :',
        sampleDeliveryDate: 'Sample Delivery Date:',
        typeOfSample: 'Type of Sample :',
        referenceSample: '....Reference Sample',
        ppSample: '....PP Sample',
        sizeSetSample: '....Size Set Sample',
        leafletSample: '....Leaflet Sample',
        photoSample: '....Photo Sample',
        shipmentSample: '....Shipment Sample',
        salesmenSample: '....Salesmen Sample',
        functionalWear: 'Functional Wear :',
        colour: 'Colour :',
        size: 'Size :',
        orderNo: 'Order No :',
        country: 'Country :',
        cartonNo: 'Carton No :',
        careSymbols: 'Care Symbols :',
    },

    // Merged cell patterns (relative to sticker start row)
    // Format: { startCol, endCol, rowOffset }
    mergedCells: [
        { startCol: 'D', endCol: 'G', rowOffset: 2 },   // IAN No. data
        { startCol: 'D', endCol: 'G', rowOffset: 3 },   // Item Description data
        { startCol: 'D', endCol: 'E', rowOffset: 4 },   // FOB Week data
        { startCol: 'D', endCol: 'G', rowOffset: 11 },  // Functional Wear data
        { startCol: 'D', endCol: 'G', rowOffset: 12 },  // Colour data
        { startCol: 'D', endCol: 'G', rowOffset: 13 },  // Size data
        { startCol: 'D', endCol: 'G', rowOffset: 14 },  // Order No data
        { startCol: 'D', endCol: 'G', rowOffset: 15 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 16 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 17 },  // Country data
        { startCol: 'D', endCol: 'G', rowOffset: 18 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 19 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 20 },  // Carton No data
        { startCol: 'D', endCol: 'G', rowOffset: 21 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 22 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 23 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 24 },  // ...
        { startCol: 'D', endCol: 'G', rowOffset: 25 },  // Care Symbols data
    ],

    // Care symbols image position (relative to sticker, col/row offsets)
    careSymbolsImage: {
        tlColOffset: 3,   // D column (0-indexed = 3)
        tlRowOffset: 25,  // Row 26 relative to start
        brColOffset: 6.99998,
        brRowOffset: 26,
    },
};

// Row structure within a sticker (row offset -> content info)
export const Template1RowStructure = [
    { offset: 2, type: 'data', label: 'ianStyleNo', mergeData: true },
    { offset: 3, type: 'data', label: 'itemDescription', mergeData: true },
    { offset: 4, type: 'split', leftLabel: 'fobWeek', rightLabel: 'sampleDeliveryDate' },
    { offset: 5, type: 'sampleType', row: 1 },
    { offset: 6, type: 'sampleType', row: 2 },
    { offset: 7, type: 'sampleType', row: 3 },
    { offset: 8, type: 'sampleType', row: 4 },
    { offset: 9, type: 'sampleType', row: 5 },
    { offset: 10, type: 'sampleType', row: 6 },
    { offset: 11, type: 'data', label: 'functionalWear', mergeData: true },
    { offset: 12, type: 'data', label: 'colour', mergeData: true },
    { offset: 13, type: 'data', label: 'size', mergeData: true },
    { offset: 14, type: 'data', label: 'orderNo', mergeData: true },
    { offset: 17, type: 'data', label: 'country', mergeData: true },
    { offset: 20, type: 'data', label: 'cartonNo', mergeData: true },
    { offset: 25, type: 'image', label: 'careSymbols' },
];
