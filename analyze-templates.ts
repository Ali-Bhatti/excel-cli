import ExcelJS from 'exceljs';
import * as path from 'path';

interface TemplateAnalysis {
    name: string;
    sheetName: string;
    columnWidths: { [col: number]: number };
    rowHeights: { [row: number]: number };
    mergedCells: string[];
    cells: CellInfo[];
    images: ImageInfo[];
    printSettings: any;
}

interface CellInfo {
    address: string;
    value: any;
    font?: any;
    alignment?: any;
    border?: any;
    fill?: any;
}

interface ImageInfo {
    range: any;
    imageId: string | number;
    extension?: string;
}

async function analyzeTemplate(filePath: string): Promise<TemplateAnalysis> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];
    const analysis: TemplateAnalysis = {
        name: path.basename(filePath),
        sheetName: worksheet.name,
        columnWidths: {},
        rowHeights: {},
        mergedCells: [],
        cells: [],
        images: [],
        printSettings: {
            paperSize: worksheet.pageSetup.paperSize,
            orientation: worksheet.pageSetup.orientation,
            margins: worksheet.pageSetup.margins,
            fitToPage: worksheet.pageSetup.fitToPage,
            fitToWidth: worksheet.pageSetup.fitToWidth,
            fitToHeight: worksheet.pageSetup.fitToHeight,
            horizontalCentered: worksheet.pageSetup.horizontalCentered,
            verticalCentered: worksheet.pageSetup.verticalCentered,
        }
    };

    // Get column widths
    for (let i = 1; i <= 20; i++) {
        const col = worksheet.getColumn(i);
        if (col.width) {
            analysis.columnWidths[i] = col.width;
        }
    }

    // Get row heights
    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
        if (row.height) {
            analysis.rowHeights[rowNumber] = row.height;
        }
    });

    // Get merged cells
    const merges = worksheet.model.merges || [];
    analysis.mergedCells = merges;

    // Get cell details
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
        row.eachCell({ includeEmpty: false }, (cell, colNumber) => {
            const cellInfo: CellInfo = {
                address: cell.address,
                value: cell.value,
                font: cell.font,
                alignment: cell.alignment,
                border: cell.border,
                fill: cell.fill,
            };
            analysis.cells.push(cellInfo);
        });
    });

    // Get images
    const images = worksheet.getImages();
    for (const image of images) {
        const imgId = typeof image.imageId === 'string' ? parseInt(image.imageId, 10) : image.imageId;
        const img = workbook.getImage(imgId);
        analysis.images.push({
            range: {
                tl: { col: image.range.tl?.col, row: image.range.tl?.row },
                br: { col: image.range.br?.col, row: image.range.br?.row },
            },
            imageId: image.imageId,
            extension: img?.extension,
        });
    }

    return analysis;
}

async function main() {
    const templates = [
        '/Users/mac/Documents/Projs/excel-cli/Template-1-full.xlsx',
        '/Users/mac/Documents/Projs/excel-cli/Template-2-full.xlsx',
        '/Users/mac/Documents/Projs/excel-cli/Template-3-full.xlsx',
    ];

    for (const templatePath of templates) {
        console.log('\n' + '='.repeat(80));
        console.log(`ANALYZING: ${path.basename(templatePath)}`);
        console.log('='.repeat(80));

        const analysis = await analyzeTemplate(templatePath);

        console.log('\n--- PRINT SETTINGS ---');
        console.log(JSON.stringify(analysis.printSettings, null, 2));

        console.log('\n--- COLUMN WIDTHS ---');
        console.log(JSON.stringify(analysis.columnWidths, null, 2));

        console.log('\n--- ROW HEIGHTS ---');
        console.log(JSON.stringify(analysis.rowHeights, null, 2));

        console.log('\n--- MERGED CELLS ---');
        console.log(JSON.stringify(analysis.mergedCells, null, 2));

        console.log('\n--- IMAGES ---');
        console.log(JSON.stringify(analysis.images, null, 2));

        console.log('\n--- CELL DATA (first 80 cells) ---');
        const cellsToShow = analysis.cells.slice(0, 80);
        for (const cell of cellsToShow) {
            console.log(`\n${cell.address}:`);
            console.log(`  Value: ${JSON.stringify(cell.value)}`);
            if (cell.font) console.log(`  Font: ${JSON.stringify(cell.font)}`);
            if (cell.alignment) console.log(`  Alignment: ${JSON.stringify(cell.alignment)}`);
            if (cell.border) console.log(`  Border: ${JSON.stringify(cell.border)}`);
        }

        console.log(`\n... Total cells: ${analysis.cells.length}`);
    }
}

main().catch(console.error);
