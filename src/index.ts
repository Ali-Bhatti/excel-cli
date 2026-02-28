#!/usr/bin/env node

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import { generateTemplate1, generateTemplate2, generateTemplate3 } from './generators';
import { Template1Params, Template2Params, Template3Params } from './types';

const program = new Command();

program
    .name('excel-cli')
    .description('Generate pixel-perfect Excel sticker templates')
    .version('1.0.0');

// Template 1 command
program
    .command('template1')
    .description('Generate Template 1 - Sample stickers (16 per sheet)')
    .requiredOption('-i, --input <path>', 'Path to JSON input file with parameter sets')
    .option('-o, --output <path>', 'Output XLSX file path', './output/template1-output.xlsx')
    .action(async (options) => {
        try {
            const inputPath = path.resolve(options.input);
            const outputPath = path.resolve(options.output);

            // Ensure output directory exists
            const outputDir = path.dirname(outputPath);
            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }

            // Read input file
            const inputData = JSON.parse(fs.readFileSync(inputPath, 'utf-8'));
            const params: Template1Params[] = inputData.stickers || inputData;

            console.log(`Generating Template 1 with ${params.length} sticker(s)...`);
            await generateTemplate1(params, outputPath);
            console.log(`Successfully generated: ${outputPath}`);
        } catch (error) {
            console.error('Error generating Template 1:', error);
            process.exit(1);
        }
    });

// Template 2 command
program
    .command('template2')
    .description('Generate Template 2 - Manufacturer stickers (8 per sheet)')
    .requiredOption('-i, --input <path>', 'Path to JSON input file with parameter sets')
    .option('-o, --output <path>', 'Output XLSX file path', './output/template2-output.xlsx')
    .action(async (options) => {
        try {
            const inputPath = path.resolve(options.input);
            const outputPath = path.resolve(options.output);

            // Ensure output directory exists
            const outputDir = path.dirname(outputPath);
            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }

            // Read input file
            const inputData = JSON.parse(fs.readFileSync(inputPath, 'utf-8'));
            const params: Template2Params[] = inputData.stickers || inputData;

            console.log(`Generating Template 2 with ${params.length} sticker(s)...`);
            await generateTemplate2(params, outputPath);
            console.log(`Successfully generated: ${outputPath}`);
        } catch (error) {
            console.error('Error generating Template 2:', error);
            process.exit(1);
        }
    });

// Template 3 command
program
    .command('template3')
    .description('Generate Template 3 - Supplier stickers (8 per sheet)')
    .requiredOption('-i, --input <path>', 'Path to JSON input file with parameter sets')
    .option('-o, --output <path>', 'Output XLSX file path', './output/template3-output.xlsx')
    .action(async (options) => {
        try {
            const inputPath = path.resolve(options.input);
            const outputPath = path.resolve(options.output);

            // Ensure output directory exists
            const outputDir = path.dirname(outputPath);
            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }

            // Read input file
            const inputData = JSON.parse(fs.readFileSync(inputPath, 'utf-8'));
            const params: Template3Params[] = inputData.stickers || inputData;

            console.log(`Generating Template 3 with ${params.length} sticker(s)...`);
            await generateTemplate3(params, outputPath);
            console.log(`Successfully generated: ${outputPath}`);
        } catch (error) {
            console.error('Error generating Template 3:', error);
            process.exit(1);
        }
    });

// Generate all templates command
program
    .command('generate-all')
    .description('Generate all templates from a combined input file')
    .requiredOption('-i, --input <path>', 'Path to JSON input file with all template data')
    .option('-d, --output-dir <path>', 'Output directory for XLSX files', './output')
    .action(async (options) => {
        try {
            const inputPath = path.resolve(options.input);
            const outputDir = path.resolve(options.outputDir);

            // Ensure output directory exists
            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }

            // Read input file
            const inputData = JSON.parse(fs.readFileSync(inputPath, 'utf-8'));

            // Generate Template 1 if data provided
            if (inputData.template1) {
                const outputPath = path.join(outputDir, 'template1-output.xlsx');
                console.log(`Generating Template 1 with ${inputData.template1.length} sticker(s)...`);
                await generateTemplate1(inputData.template1, outputPath);
                console.log(`Successfully generated: ${outputPath}`);
            }

            // Generate Template 2 if data provided
            if (inputData.template2) {
                const outputPath = path.join(outputDir, 'template2-output.xlsx');
                console.log(`Generating Template 2 with ${inputData.template2.length} sticker(s)...`);
                await generateTemplate2(inputData.template2, outputPath);
                console.log(`Successfully generated: ${outputPath}`);
            }

            // Generate Template 3 if data provided
            if (inputData.template3) {
                const outputPath = path.join(outputDir, 'template3-output.xlsx');
                console.log(`Generating Template 3 with ${inputData.template3.length} sticker(s)...`);
                await generateTemplate3(inputData.template3, outputPath);
                console.log(`Successfully generated: ${outputPath}`);
            }

            console.log('All templates generated successfully!');
        } catch (error) {
            console.error('Error generating templates:', error);
            process.exit(1);
        }
    });

program.parse();
