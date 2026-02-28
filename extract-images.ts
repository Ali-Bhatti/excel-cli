import ExcelJS from 'exceljs';
import * as fs from 'fs';
import * as path from 'path';

async function extractImages() {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('/Users/mac/Documents/Projs/excel-cli/Template-1-full.xlsx');

    // Create assets directory
    const assetsDir = '/Users/mac/Documents/Projs/excel-cli/assets';
    if (!fs.existsSync(assetsDir)) {
        fs.mkdirSync(assetsDir, { recursive: true });
    }

    // Get the image
    const worksheet = workbook.worksheets[0];
    const images = worksheet.getImages();

    console.log(`Found ${images.length} images`);

    for (let i = 0; i < images.length; i++) {
        const image = images[i];
        const imgId = typeof image.imageId === 'string' ? parseInt(image.imageId, 10) : image.imageId;
        const img = workbook.getImage(imgId);

        if (img && img.buffer) {
            const filename = `care-symbols.${img.extension}`;
            const filepath = path.join(assetsDir, filename);
            fs.writeFileSync(filepath, Buffer.from(img.buffer as ArrayBuffer));
            console.log(`Saved: ${filepath}`);
            break; // Only save the first unique image (they all reference the same one)
        }
    }
}

extractImages().catch(console.error);
