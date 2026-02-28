import ExcelJS from 'exceljs';

// Template 1 - Sample sticker parameters
export interface Template1Params {
    ianStyleNo: string;
    itemDescription: string;
    fobWeek?: string;
    sampleDeliveryDate: string;
    sampleType: SampleType;
    colour: string;
    size: string;
    orderNo: string;
    country: string;
    cartonNo: string;
}

export type SampleType =
    | 'reference'
    | 'pp'
    | 'sizeset'
    | 'leaflet'
    | 'photo'
    | 'shipment'
    | 'salesmen';

// Template 2 - Manufacturer sticker parameters
export interface Template2Params {
    manufacturer: string;
    ian: string;
    batch: string;
    ianDop: string;
    ianKl: string;
    ianUsa: string;
    theme: string;
    date: string;
    buyer: string;
    weight: string;
    styleTotal: string;
    style: string;
    quality: string;
    itemDescription: string;
}

// Template 3 - Supplier sticker parameters
export interface Template3Params {
    supplier: string;
    ian: string;
    batch: string;
    ianDop: string;
    ianKl: string;
    ianUsa: string;
    theme: string;
    date: string;
    buyer: string;
    weight: string;
    stylesTotal: string;
    styleColour: string;
    quality: string;
    itemDescription: string;
}

// Cell styling types
export interface CellStyle {
    font?: Partial<ExcelJS.Font>;
    alignment?: Partial<ExcelJS.Alignment>;
    border?: Partial<ExcelJS.Borders>;
    fill?: ExcelJS.Fill;
}

// Sticker position type
export interface StickerPosition {
    row: number;
    isLeft: boolean;
}

// Column definitions
export interface ColumnDefinition {
    col: number;
    width: number;
}

// Merged cell range
export interface MergeRange {
    startCol: string;
    endCol: string;
    row: number;
}

// Image position
export interface ImagePosition {
    tl: { col: number; row: number };
    br: { col: number; row: number };
}
