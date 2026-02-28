import ExcelJS from 'exceljs';
import * as path from 'path';

// Shared fonts used across all templates
export const Fonts = {
    calibri5: { name: 'Calibri', size: 5, family: 2 } as Partial<ExcelJS.Font>,
    calibri9: { name: 'Calibri', size: 9, family: 2 } as Partial<ExcelJS.Font>,
    calibri10: { name: 'Calibri', size: 10, family: 2 } as Partial<ExcelJS.Font>,
    calibri12: { name: 'Calibri', size: 12, family: 2 } as Partial<ExcelJS.Font>,
};

// Border style used across all templates
export const Borders = {
    thin: {
        left: { style: 'thin' as const },
        right: { style: 'thin' as const },
        top: { style: 'thin' as const },
        bottom: { style: 'thin' as const },
    } as Partial<ExcelJS.Borders>,
};

// Alignment options
export const Alignment = {
    centerMiddle: {
        horizontal: 'center' as const,
        vertical: 'middle' as const
    } as Partial<ExcelJS.Alignment>,
    centerMiddleWrap: {
        horizontal: 'center' as const,
        vertical: 'middle' as const,
        wrapText: true
    } as Partial<ExcelJS.Alignment>,
};

// Print settings for A4 paper
export const PrintSettings = {
    paperSize: 9, // A4
    orientation: 'portrait' as const,
    margins: {
        left: 0,
        right: 0,
        top: 0.75,
        bottom: 0.75,
        header: 0.3,
        footer: 0.3,
    },
    fitToPage: false,
    fitToWidth: 1,
    fitToHeight: 1,
};

// Asset paths
export const Assets = {
    careSymbols: path.resolve(__dirname, '../../assets/care-symbols.png'),
};

// Spacer column width (used for margins)
export const SPACER_WIDTH = 0.1640625;
