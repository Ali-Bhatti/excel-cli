import ExcelJS from 'exceljs';
import { Template1Params, SampleType } from '../types';
import { Template1Config } from '../config/template1.config';
import { Fonts, Borders, Alignment, Assets } from '../config/shared.config';
import {
    applyBorderedCell,
    setColumnWidths,
    setRowHeights,
    mergeCellRange,
    applyPrintSettings,
    addImageToWorksheet,
    createWorkbook,
    saveWorkbook,
    getColumnNumber,
    getColumnLetter,
} from '../utils/excel-helpers';

const config = Template1Config;
const labels = config.labels;

/**
 * Generate Template 1 Excel file with sample stickers (16 per sheet)
 */
export async function generateTemplate1(
    params: Template1Params[],
    outputPath: string
): Promise<void> {
    if (params.length > config.maxStickers) {
        throw new Error(`Template 1 supports maximum ${config.maxStickers} stickers`);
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
        generateStickerContent(workbook, worksheet, startRow, isLeft, stickerParams);
    }

    // Save workbook
    await saveWorkbook(workbook, outputPath);
}

/**
 * Generate content for a single sticker
 */
function generateStickerContent(
    workbook: ExcelJS.Workbook,
    worksheet: ExcelJS.Worksheet,
    startRow: number,
    isLeft: boolean,
    params: Template1Params | null
): void {
    const cols = isLeft ? config.leftSticker : config.rightSticker;
    const colShift = isLeft ? 0 : 8; // Shift columns for right sticker

    // Row 3 (offset 2): IAN No. Style No.
    generateDataRow(worksheet, startRow + 2, cols, labels.ianStyleNo, params?.ianStyleNo || 'PARAM', colShift);

    // Row 4 (offset 3): Item Description
    generateDataRow(worksheet, startRow + 3, cols, labels.itemDescription, params?.itemDescription || 'PARAM', colShift);

    // Row 5 (offset 4): FOB Week + Sample Delivery Date
    generateSplitRow(worksheet, startRow + 4, cols, labels.fobWeek, params?.fobWeek || '', labels.sampleDeliveryDate, params?.sampleDeliveryDate || 'PARAM', colShift);

    // Rows 6-11 (offsets 5-10): Type of Sample rows
    generateSampleTypeRows(worksheet, startRow, cols, params?.sampleType || null, colShift);

    // Row 12 (offset 11): Functional Wear (always blank)
    generateDataRow(worksheet, startRow + 11, cols, labels.functionalWear, '', colShift);

    // Row 13 (offset 12): Colour
    generateDataRow(worksheet, startRow + 12, cols, labels.colour, params?.colour || 'PARAM', colShift);

    // Row 14 (offset 13): Size
    generateDataRow(worksheet, startRow + 13, cols, labels.size, params?.size || 'PARAM', colShift);

    // Row 15 (offset 14): Order No
    generateDataRow(worksheet, startRow + 14, cols, labels.orderNo, params?.orderNo || 'PARAM', colShift);

    // Rows 16-17 (offsets 15-16): Empty rows with borders
    for (let offset = 15; offset <= 16; offset++) {
        generateEmptyRow(worksheet, startRow + offset, cols, colShift);
    }

    // Row 18 (offset 17): Country
    generateDataRow(worksheet, startRow + 17, cols, labels.country, params?.country || 'PARAM', colShift);

    // Rows 19-20 (offsets 18-19): Empty rows with borders
    for (let offset = 18; offset <= 19; offset++) {
        generateEmptyRow(worksheet, startRow + offset, cols, colShift);
    }

    // Row 21 (offset 20): Carton No
    generateDataRow(worksheet, startRow + 20, cols, labels.cartonNo, params?.cartonNo || 'PARAM', colShift);

    // Rows 22-25 (offsets 21-24): Empty rows with borders
    for (let offset = 21; offset <= 24; offset++) {
        generateEmptyRow(worksheet, startRow + offset, cols, colShift);
    }

    // Row 26 (offset 25): Care Symbols with image
    generateCareSymbolsRow(workbook, worksheet, startRow + 25, cols, colShift);
}

/**
 * Generate a standard data row with label and merged data
 */
function generateDataRow(
    worksheet: ExcelJS.Worksheet,
    row: number,
    cols: typeof config.leftSticker,
    labelText: string,
    dataValue: string,
    colShift: number
): void {
    const labelCol = cols.labelCol;
    const dataStartCol = cols.dataStartCol;
    const dataEndCol = cols.dataCheckCol2; // Column G or O

    // Label cell
    applyBorderedCell(
        worksheet.getCell(row, labelCol),
        labelText,
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Merge data cells
    const startColLetter = getColumnLetter(dataStartCol);
    const endColLetter = getColumnLetter(dataEndCol);
    mergeCellRange(worksheet, startColLetter, endColLetter, row);

    // Apply value and styling to merged range
    const dataCell = worksheet.getCell(row, dataStartCol);
    applyBorderedCell(dataCell, dataValue, Fonts.calibri5, Alignment.centerMiddle);

    // Apply borders to all cells in the range
    for (let col = dataStartCol; col <= dataEndCol; col++) {
        const cell = worksheet.getCell(row, col);
        cell.border = Borders.thin;
    }
}

/**
 * Generate a split row (FOB Week + Sample Delivery Date)
 */
function generateSplitRow(
    worksheet: ExcelJS.Worksheet,
    row: number,
    cols: typeof config.leftSticker,
    leftLabel: string,
    leftValue: string,
    rightLabel: string,
    rightValue: string,
    colShift: number
): void {
    const labelCol = cols.labelCol;

    // FOB Week label
    applyBorderedCell(
        worksheet.getCell(row, labelCol),
        leftLabel,
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Merge FOB Week data (D:E or L:M)
    const fobStartLetter = getColumnLetter(cols.dataStartCol);
    const fobEndLetter = getColumnLetter(cols.dataCheckCol1);
    mergeCellRange(worksheet, fobStartLetter, fobEndLetter, row);

    const fobCell = worksheet.getCell(row, cols.dataStartCol);
    applyBorderedCell(fobCell, leftValue, Fonts.calibri5, Alignment.centerMiddle);

    // Apply borders to FOB cells
    worksheet.getCell(row, cols.dataCheckCol1).border = Borders.thin;

    // Sample Delivery Date label
    applyBorderedCell(
        worksheet.getCell(row, cols.dataCol2),
        rightLabel,
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Sample Delivery Date value
    applyBorderedCell(
        worksheet.getCell(row, cols.dataCheckCol2),
        rightValue,
        Fonts.calibri5,
        Alignment.centerMiddle
    );
}

/**
 * Generate sample type rows (6 rows with checkbox options)
 */
function generateSampleTypeRows(
    worksheet: ExcelJS.Worksheet,
    startRow: number,
    cols: typeof config.leftSticker,
    selectedType: SampleType | null,
    colShift: number
): void {
    const sampleTypeRows = [
        { offset: 5, left: { label: labels.referenceSample, type: 'reference' as SampleType }, right: { label: labels.ppSample, type: 'pp' as SampleType } },
        { offset: 6, left: { label: labels.sizeSetSample, type: 'sizeset' as SampleType }, right: { label: labels.leafletSample, type: 'leaflet' as SampleType } },
        { offset: 7, left: { label: labels.photoSample, type: 'photo' as SampleType }, right: { label: labels.shipmentSample, type: 'shipment' as SampleType } },
        { offset: 8, left: { label: '', type: null }, right: { label: '', type: null } },
        { offset: 9, left: { label: '', type: null }, right: { label: '', type: null } },
        { offset: 10, left: { label: labels.salesmenSample, type: 'salesmen' as SampleType }, right: { label: '', type: null } },
    ];

    // First row has the "Type of Sample :" label
    const firstRow = startRow + 5;
    applyBorderedCell(
        worksheet.getCell(firstRow, cols.labelCol),
        labels.typeOfSample,
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Rest of the label column cells are empty but bordered
    for (let i = 1; i < sampleTypeRows.length; i++) {
        applyBorderedCell(
            worksheet.getCell(startRow + 5 + i, cols.labelCol),
            '',
            Fonts.calibri5,
            Alignment.centerMiddle
        );
    }

    // Generate each sample type row
    for (const rowDef of sampleTypeRows) {
        const row = startRow + rowDef.offset;

        // Left option
        applyBorderedCell(
            worksheet.getCell(row, cols.dataStartCol),
            rowDef.left.label,
            Fonts.calibri5,
            Alignment.centerMiddle
        );

        // Left checkbox
        const leftChecked = selectedType === rowDef.left.type;
        applyBorderedCell(
            worksheet.getCell(row, cols.dataCheckCol1),
            leftChecked ? '(  X  )' : '(     )',
            Fonts.calibri5,
            Alignment.centerMiddle
        );

        // Right option
        applyBorderedCell(
            worksheet.getCell(row, cols.dataCol2),
            rowDef.right.label,
            Fonts.calibri5,
            Alignment.centerMiddle
        );

        // Right checkbox
        const rightChecked = selectedType === rowDef.right.type;
        applyBorderedCell(
            worksheet.getCell(row, cols.dataCheckCol2),
            rightChecked ? '(  X  )' : '(     )',
            Fonts.calibri5,
            Alignment.centerMiddle
        );
    }
}

/**
 * Generate an empty row with borders
 */
function generateEmptyRow(
    worksheet: ExcelJS.Worksheet,
    row: number,
    cols: typeof config.leftSticker,
    colShift: number
): void {
    // Label cell
    applyBorderedCell(
        worksheet.getCell(row, cols.labelCol),
        '',
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Merge data cells
    const startColLetter = getColumnLetter(cols.dataStartCol);
    const endColLetter = getColumnLetter(cols.dataCheckCol2);
    mergeCellRange(worksheet, startColLetter, endColLetter, row);

    // Apply value and styling to merged range
    const dataCell = worksheet.getCell(row, cols.dataStartCol);
    applyBorderedCell(dataCell, '', Fonts.calibri5, Alignment.centerMiddle);

    // Apply borders to all cells in the range
    for (let col = cols.dataStartCol; col <= cols.dataCheckCol2; col++) {
        worksheet.getCell(row, col).border = Borders.thin;
    }
}

/**
 * Generate the Care Symbols row with embedded image
 */
function generateCareSymbolsRow(
    workbook: ExcelJS.Workbook,
    worksheet: ExcelJS.Worksheet,
    row: number,
    cols: typeof config.leftSticker,
    colShift: number
): void {
    // Label cell
    applyBorderedCell(
        worksheet.getCell(row, cols.labelCol),
        labels.careSymbols,
        Fonts.calibri5,
        Alignment.centerMiddle
    );

    // Merge data cells
    const startColLetter = getColumnLetter(cols.dataStartCol);
    const endColLetter = getColumnLetter(cols.dataCheckCol2);
    mergeCellRange(worksheet, startColLetter, endColLetter, row);

    // Apply styling to merged range
    const dataCell = worksheet.getCell(row, cols.dataStartCol);
    dataCell.border = Borders.thin;

    // Apply borders to all cells in the range
    for (let col = cols.dataStartCol; col <= cols.dataCheckCol2; col++) {
        worksheet.getCell(row, col).border = Borders.thin;
    }

    // Add care symbols image
    const imagePosition = {
        tl: { col: cols.dataStartCol - 1, row: row - 1 }, // 0-indexed
        br: { col: cols.dataCheckCol2 - 0.00002, row: row },
    };

    addImageToWorksheet(workbook, worksheet, Assets.careSymbols, imagePosition);
}

export default generateTemplate1;
