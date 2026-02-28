import { SPACER_WIDTH } from './shared.config';

// Template 2 configuration - Manufacturer stickers (8 per sheet)
export const Template2Config = {
    // Maximum number of stickers per sheet
    maxStickers: 8,

    // Stickers per row (2 columns: left and right)
    stickersPerRow: 2,

    // Number of rows each sticker block occupies
    rowsPerSticker: 19,

    // Starting rows for each sticker row (4 rows of stickers)
    stickerStartRows: [1, 20, 39, 58],

    // Column widths (1-indexed)
    columnWidths: {
        1: SPACER_WIDTH,   // A - spacer
        2: SPACER_WIDTH,   // B - spacer
        3: 26,             // C - label column
        4: 26,             // D - data column
        5: SPACER_WIDTH,   // E - spacer
        6: SPACER_WIDTH,   // F - spacer
        7: SPACER_WIDTH,   // G - spacer
        8: 26,             // H - label column (right sticker)
        9: 26,             // I - data column (right sticker)
        10: SPACER_WIDTH,  // J - spacer
        11: SPACER_WIDTH,  // K - spacer
    } as { [key: number]: number },

    // Left sticker column mappings
    leftSticker: {
        labelCol: 3,  // C
        dataCol: 4,   // D
    },

    // Right sticker column mappings
    rightSticker: {
        labelCol: 8,  // H
        dataCol: 9,   // I
    },

    // Row heights relative to sticker start (0-indexed offset)
    rowHeights: {
        0: 5,    // Spacer row
        2: 16,   // Lieferant/Manufacturer
        3: 18,   // IAN
        4: 18,   // Charge/Batch
        5: 16,   // IAN DOP
        6: 16,   // IAN KL
        7: 16,   // IAN USA
        8: 16,   // Thema/Theme
        9: 16,   // Datum/Date
        10: 16,  // Einkäufer/Buyer
        11: 16,  // Gewicht/Weight
        12: 16,  // Style total
        13: 16,  // Style
        14: 24,  // Quality
        15: 30,  // Item Description
        17: 30,  // Bottom row
    } as { [key: number]: number },

    // Fixed labels (German/English)
    labels: {
        manufacturer: 'Lieferant/ Manufacturer',
        ian: 'IAN',
        batch: 'Charge/ Batch',
        ianDop: 'IAN DOP/ Double Project',
        ianKl: 'IAN KL',
        ianUsa: 'IAN USA',
        theme: 'Thema/ Theme',
        date: 'Datum/ Date',
        buyer: 'Einkäufer/ Buyer',
        weight: 'Gewicht/ Weight',
        styleTotal: 'Style total',
        style: 'Style',
        quality: 'Qualität/ Quality',
        itemDescription: 'Artikelbezeichnung/ Item-Description',
    },

    // Row structure within a sticker (row offset -> field key)
    rowStructure: [
        { offset: 2, field: 'manufacturer', fontSize: 10 },
        { offset: 3, field: 'ian', fontSize: 12 },
        { offset: 4, field: 'batch', fontSize: 12 },
        { offset: 5, field: 'ianDop', fontSize: 10 },
        { offset: 6, field: 'ianKl', fontSize: 10 },
        { offset: 7, field: 'ianUsa', fontSize: 10 },
        { offset: 8, field: 'theme', fontSize: 10 },
        { offset: 9, field: 'date', fontSize: 10 },
        { offset: 10, field: 'buyer', fontSize: 10 },
        { offset: 11, field: 'weight', fontSize: 10 },
        { offset: 12, field: 'styleTotal', fontSize: 10 },
        { offset: 13, field: 'style', fontSize: 10 },
        { offset: 14, field: 'quality', fontSize: 10 },
        { offset: 15, field: 'itemDescription', fontSize: 10 },
    ],
};
