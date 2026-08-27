export interface PartNumberInfo {
  partNumber: number;
  totalQuantity: number;
}

export interface LandingPartNumberResponse {
  partNumber: string;
  equivalent: string;
  totalParts: number;
  SNP: number;
  boxQuantity: number;
  unitPrice: number;
  invoice: string;
}

export interface LandingInterface {
  customer: string;
  landingType: landingType;
  ID: string;
  stages: [LandingStage];
  createdBy: string;
  invoices: [InvoiceInterface];
  createdAt: Date;
  updatedAt: Date;
}

interface InvoiceInterface {
  order: string;
  partNumbers: [partNumber];
}

interface partNumber {
  partNumber: string;
  equivalent: string;
  totalParts: number;
  SNP: number;
  boxQuantity: number;
  Code: number;
  unitPrice: number;
  ajust: [];
  receivedQuantity: number;
}

interface PartNumberWithOrder extends partNumber {
  order: string;
}

export interface LandingStage {
  stageName: stageName; // ej. "Collection", "Overland travel"
  confirmationDate: Date; // cuando se confirmó el stage
  requireDocs: boolean; // si este stage requiere docs
  docValue: string; // tipo o nota del doc (ej. "PO,INV,BL")
  landingInformation: [StageInJourneyInformation]; // para qué landing types aplica y el orden
}

type stageName =
  | 'Collection'
  | 'Overland travel'
  | 'Origin customs crossing'
  | 'Oversea travel'
  | 'On customs agent warehouse'
  | 'Custom crossing'
  | 'On nacional transit to VLM'
  | 'On VLM warehouse'
  | 'On reception proccess';

interface StageInJourneyInformation {
  landingType: string;
  stageOrder: number;
}

type landingType = 'Maritime' | 'Terrestrial';

export interface CreateJourney {
  customer: string;
  landingType: string;
  order: string;
  landingDate: Date;
  createdBy: string;
  invoices: Invoice[];
}

export interface SelectedPartNumber extends CatalogItems {
  // Invoice: string;
  TotalQuantity: number;
  UnitPrice: number;
}

export interface CatalogItems {
  Code: number;
  Equivalent: string;
  PartNumber: string;
  SNP: number;
}

export interface Invoice {
  order: string;
  partNumbers: SelectedPartNumber[];
}
