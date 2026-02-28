import ExcelJS from 'exceljs';
import { Template3Params } from '../types';
import { Template3Config } from '../config/template3.config';
import { Fonts, Borders, Alignment } from '../config/shared.config';
import {
    applyBorderedCell,
    setColumnWidths,
    setRowHeights,
    applyPrintSettings,
    createWorkbook,
    saveWorkbook,
} from '../utils/excel-helpers';

const config = Template3Config;
const labels = config.labels;

/**
 * Get font based on size
 */
function getFontBySize(size: number): Partial<ExcelJS.Font> {
    switch (size) {
        case 12:
            return Fonts.calibri12;
        case 9:
            return Fonts.calibri9;
        default:
            return Fonts.calibri9;
    }
}

/**
 * Generate Template 3 Excel file with supplier stickers (8 per sheet)
 */
export async function generateTemplate3(
    params: Template3Params[],
    outputPath: string
): Promise<void> {
    if (params.length > config.maxStickers) {
        throw new Error(`Template 3 supports maximum ${config.maxStickers} stickers`);
    }

    const workbook = createWorkbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    // Apply print settings
    applyPrintSettings(worksheet);

    // Set column widths
    setColumnWidths(worksheet, config.columnWidths);

    // Generate all sticker blocks (even empty ones for proper layout)
    for (let i = 0; i < config.maxStickers; i++) {
        const stickerIndex = i;
        const rowIndex = Math.floor(stickerIndex / config.stickersPerRow);
        const isLeft = stickerIndex % 2 === 0;
        const startRow = config.stickerStartRows[rowIndex];

        // Set row heights for this sticker block
        setRowHeights(worksheet, startRow, config.rowHeights);

        // Get parameters for this sticker (if available)
        const stickerParams = params[i] || null;

        // Generate sticker content
        generateStickerContent(worksheet, startRow, isLeft, stickerParams);
    }

    // Save workbook
    await saveWorkbook(workbook, outputPath);
}

/**
 * Generate content for a single sticker
 */
function generateStickerContent(
    worksheet: ExcelJS.Worksheet,
    startRow: number,
    isLeft: boolean,
    params: Template3Params | null
): void {
    const cols = isLeft ? config.leftSticker : config.rightSticker;

    // Generate each row based on rowStructure
    for (const rowDef of config.rowStructure) {
        const row = startRow + rowDef.offset;
        const font = getFontBySize(rowDef.fontSize);
        const labelKey = rowDef.field as keyof typeof labels;
        const labelText = labels[labelKey] || '';

        // Get data value from params or use 'PARAM' placeholder
        let dataValue = 'PARAM';
        if (params) {
            const paramKey = rowDef.field as keyof Template3Params;
            dataValue = params[paramKey] || '';
        }

        // Label cell
        applyBorderedCell(
            worksheet.getCell(row, cols.labelCol),
            labelText,
            font,
            Alignment.centerMiddleWrap
        );

        // Data cell
        applyBorderedCell(
            worksheet.getCell(row, cols.dataCol),
            dataValue,
            font,
            Alignment.centerMiddleWrap
        );
    }

    // Add any additional empty bordered rows for spacing
    const emptyRows = [16, 17, 18]; // Relative offsets for empty rows
    for (const offset of emptyRows) {
        const row = startRow + offset;
        // Only add if row exists
        if (offset <= 18) {
            applyBorderedCell(
                worksheet.getCell(row, cols.labelCol),
                '',
                Fonts.calibri9,
                Alignment.centerMiddleWrap
            );
            applyBorderedCell(
                worksheet.getCell(row, cols.dataCol),
                '',
                Fonts.calibri9,
                Alignment.centerMiddleWrap
            );
        }
    }
}

export default generateTemplate3;
