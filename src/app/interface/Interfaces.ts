export interface RouteInfo {
  path: string;
  title: string;
}

export enum Color {
  blue,
  orange,
  green,
  red,
  grey,
  yellow,
  purple,
}

export const ColorMap = {
  [Color.blue]: '#2563eb',
  [Color.orange]: '#f97316',
  [Color.green]: '#16a34a',
  [Color.red]: '#ef4444',
  [Color.grey]: '#111827',
  [Color.yellow]: '#eab308',
  [Color.purple]: '#8b5cf6',
};

export interface MovementPartNumber {
  _id: {
    Customer: string;
    PartNumber: string;
  };
  Total: number;
}

export interface CustomerResponse {
  customerName: string;
}

export interface CatalogItems {
  Code: number;
  Equivalent: string;
  PartNumber: string;
  SNP: number;
}

export interface CatalogServerResponse {
  message: string;
  status: number;
  data: CatalogItems[];
}

export interface FileInterface {
  _id: string;
  originalName: string;
  fileName: string;
  path: string;
  mimeType: string;
  size: number;
  uploadedAt: Date;
}
