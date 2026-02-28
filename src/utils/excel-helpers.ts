import ExcelJS from 'exceljs';
import { Borders, Alignment, PrintSettings } from '../config/shared.config';

/**
 * Apply standard cell styling with borders and alignment
 */
export function applyBorderedCell(
    cell: ExcelJS.Cell,
    value: string | number | null,
    font: Partial<ExcelJS.Font>,
    alignment: Partial<ExcelJS.Alignment> = Alignment.centerMiddle
): void {
    cell.value = value;
    cell.font = font;
    cell.alignment = alignment;
    cell.border = Borders.thin;
}

/**
 * Set column widths from a configuration object
 */
export function setColumnWidths(
    worksheet: ExcelJS.Worksheet,
    widths: { [key: number]: number }
): void {
    for (const [col, width] of Object.entries(widths)) {
        worksheet.getColumn(parseInt(col)).width = width;
    }
}

/**
 * Set row heights for a sticker block
 */
export function setRowHeights(
    worksheet: ExcelJS.Worksheet,
    startRow: number,
    heights: { [key: number]: number }
): void {
    for (const [offset, height] of Object.entries(heights)) {
        const rowNumber = startRow + parseInt(offset);
        worksheet.getRow(rowNumber).height = height;
    }
}

/**
 * Merge cells in a range
 */
export function mergeCellRange(
    worksheet: ExcelJS.Worksheet,
    startCol: string,
    endCol: string,
    row: number
): void {
    worksheet.mergeCells(`${startCol}${row}:${endCol}${row}`);
}

/**
 * Apply print settings to worksheet
 */
export function applyPrintSettings(worksheet: ExcelJS.Worksheet): void {
    worksheet.pageSetup.paperSize = PrintSettings.paperSize;
    worksheet.pageSetup.orientation = PrintSettings.orientation;
    worksheet.pageSetup.margins = PrintSettings.margins;
    worksheet.pageSetup.fitToPage = PrintSettings.fitToPage;
    worksheet.pageSetup.fitToWidth = PrintSettings.fitToWidth;
    worksheet.pageSetup.fitToHeight = PrintSettings.fitToHeight;
}

/**
 * Add an image to the worksheet at specified position
 */
export function addImageToWorksheet(
    workbook: ExcelJS.Workbook,
    worksheet: ExcelJS.Worksheet,
    imagePath: string,
    position: {
        tl: { col: number; row: number };
        br: { col: number; row: number };
    }
): void {
    const imageId = workbook.addImage({
        filename: imagePath,
        extension: 'png',
    });

    // Use type assertion - ExcelJS types are overly strict but this works at runtime
    worksheet.addImage(imageId, position as ExcelJS.ImageRange);
}

/**
 * Get column letter from number (1 = A, 2 = B, etc.)
 */
export function getColumnLetter(colNumber: number): string {
    let letter = '';
    let num = colNumber;
    while (num > 0) {
        const mod = (num - 1) % 26;
        letter = String.fromCharCode(65 + mod) + letter;
        num = Math.floor((num - 1) / 26);
    }
    return letter;
}

/**
 * Get column number from letter (A = 1, B = 2, etc.)
 */
export function getColumnNumber(colLetter: string): number {
    let num = 0;
    for (let i = 0; i < colLetter.length; i++) {
        num = num * 26 + (colLetter.charCodeAt(i) - 64);
    }
    return num;
}

/**
 * Create a new workbook with standard settings
 */
export function createWorkbook(): ExcelJS.Workbook {
    return new ExcelJS.Workbook();
}

/**
 * Save workbook to file
 */
export async function saveWorkbook(
    workbook: ExcelJS.Workbook,
    outputPath: string
): Promise<void> {
    await workbook.xlsx.writeFile(outputPath);
}

/**
 * Fill empty bordered cells in a range (for empty sticker spaces)
 */
export function fillEmptyBorderedRange(
    worksheet: ExcelJS.Worksheet,
    startRow: number,
    endRow: number,
    columns: number[],
    font: Partial<ExcelJS.Font>
): void {
    for (let row = startRow; row <= endRow; row++) {
        for (const col of columns) {
            const cell = worksheet.getCell(row, col);
            if (!cell.value) {
                cell.value = '';
                cell.font = font;
                cell.alignment = Alignment.centerMiddle;
                cell.border = Borders.thin;
            }
        }
    }
}

/**
 * Adjust column letters for right sticker (shift by 8 columns)
 */
export function shiftColumn(colLetter: string, shift: number): string {
    const colNum = getColumnNumber(colLetter);
    return getColumnLetter(colNum + shift);
}
