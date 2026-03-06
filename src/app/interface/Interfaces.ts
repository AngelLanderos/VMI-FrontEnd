export interface RouteInfo {
  path: string;
  title: string;
};

export interface loginResponse {
  message: string;
  token: string;
  userFind: User;
  isNewUser: boolean;
  VMIToken: string;
};

export enum Color {
  blue,
  orange,
  green,
  red,
  grey,
  yellow,
  purple
}

type landingType = 'Maritime' | 'Terrestrial';

export const ColorMap = {
  [Color.blue]: '#2563eb',
  [Color.orange]: '#f97316',
  [Color.green]: '#16a34a',
  [Color.red]: '#ef4444',
  [Color.grey]: '#111827',
  [Color.yellow]: '#eab308',
  [Color.purple]: '#8b5cf6',
};

export enum Roles {
  user,
  manager,
  devStaff,
  devManager
}

export interface User {
  username: string;
  email: string;
  area: string;
  rol: string;
  customer: string;
  isNewUser: boolean;
  isValid: boolean;
  currentValidationCode: string;
};

export interface GeneralInbound {
  _id: {
     InboundFolio: string,
  RequirementFolio: string,
  InboundDate: Date,
  Customer: string
  }
};

export interface MovementPartNumber {
  _id:{
 Customer:string,
 PartNumber:string
},
Total:number
}

export interface ListInbound {
  InboundFolio:string;
  InboundDate:Date;
  Container:string;
  SKU:number;
  EAN:string;
  PartNumber:string;
  Invoice:string;
  Lot:string;
  PackingList:string;
  SerialNumber:string;
  Origin:string;
  Destination:string;
};

export interface DetailInbound {
  InboundDate:Date, //Only Date
  InboundFolio:string,
  Container:string,
  PalletFolio:string,
  ItemCode:number,
  SKU:number,
  EAN:string,
  RAN:string,
  PartNumber:string,
  Equivalent:string,
  Description:string,
  SNP:number,
  PalletNumber:number,
  UserPalletNumber:string,
  Invoice:string,
  Lot:string,
  PackingList:string,
  SerialNumber:string,
  Origin:string,
  Destination:string,
  InitWeight:number,
  InitWeightUnit:string,
  FinalWeight:number,
  FinalWeightUnit:string,
  TareWeight:number,
  ExpirationDate:Date,
  ManufatureDate:Date,
  ExpirationDateAlert:number, //Days
  ItemBlockingByExpiration:number, //Days
  PurchaseOrder:string,
  Status:string, // Only Informative
  BoxesQuantity:number,
  PartsQuantity:number,
  TotalQuantity:number,
  CustomerReference:string,
  Warehouse:string,
  Customer:string,
  UserEmployee_ID:number,
  RegistrationDateAndTime:Date, //Date and Time
  IMMEX:boolean,
  JOB:string,
  CDN:string
};

export interface GeneralOutbound {
  _id: {
     OutboundFolio: string,
  RequirementFolio: string,
  OutboundDate: Date,
  Customer: string
  }

};

export interface ListOutbound {
  OutboundFolio: string;
  OutboundDate:Date;
  Container:string;
  SKU:number;
  EAN:string;
  PartNumber:string;
  Invoice:string;
  Lot:string;
  PackingList:string;
  SerialNumber:string;
  Origin:string;
  Destination:string;
};

export interface DetailOutbound {
  OutboundDate:Date,
  OutboundFolio:string,
  Container:string,
  PalletFolio:string,
  Location:string,
  ItemCode:number,
  SKU:number,
  EAN:string,
  RAN:string,
  PartNumber:string,
  Equivalent:string,
  Description:string,
  SNP:number,
  PalletNumber:number,
  UserPalletNumber:string,
  Invoice:string,
  Lot:string,
  PackingList:string,
  SerialNumber:string,
  Origin:string,
  Destination:string,
  InitWeight:number,
  InitWeightUnit:string,
  FinalWeight:number,
  FinalWeightUnit:string,
  TareWeight:number,
  ExpirationDate:Date,
  ManufatureDate:Date,
  PurchaseOrder:string,
  Status:string,
  BoxesQuantity:number,
  PartsQuantity:number,
  TotalQuantity:number,
  CustomerReference:string,
  Warehouse:string,
  Customer:string,
  UserEmployee_ID:number,
  RegistrationDateAndTime:Date, //Date and Time
  IMMEX:boolean,
  JOB:string,
  CDN:string
};

export interface GeneralInventory {
  _id: {
    PartNumber: string,
    Customer: string,
  }
};

export interface ListInventory {
  SKU:number;
  EAN:string;
  Stock: number,
  PartNumber:string;
  Description:string;
  Invoice:string;
  Lot:string;
  PackingList:string;
  SerialNumber:string;
  Origin:string;
  Destination:string;
};

export interface DetailInventory {
  ItemCode:number,
  SKU:number,
  EAN:string,
  RAN:string,
  PartNumber:string,
  Equivalent:string,
  Description:string,
  SNP:number,
  Invoice:string,
  Lot:string,
  PackingList:string,
  SerialNumber:string,
  Origin:string,
  Destination:string,
  InitWeight:number,
  InitWeightUnit:string,
  FinalWeight:number,
  FinalWeightUnit:string,
  ExpirationDate:Date,
  ManufatureDate:Date,
  ExpirationDateAlert:Date,
  ItemBlockingByExpiration:Date,
  PurchaseOrder:string,
  Stock:number,
  Warehouse:string,
  Customer:string,
  Location:string,
  IMMEX:boolean,
  JOB:string,
  CDN:string,
  Status:string
};

export interface CreateJourney {
  customer: string;
  landingType: string;
  order: string;
  landingDate: Date;
  createdBy: string;
  partNumbers: SelectedPartNumber[];
};

export interface PartNumberInfo {
  partNumber: number;
  totalQuantity: number;
}

export interface LandingPartNumberResponse {
      partNumber: string,
      equivalent: string,
      totalParts: number,
      SNP: number,
      boxQuantity: number,
      unitPrice:number
}

export interface CustomerResponse {
  customerName: string;
}

export interface CatalogItems {
 Code:number,
 Equivalent:string,
 PartNumber:string,
 SNP:number
}

export interface SelectedPartNumber extends CatalogItems {
  TotalQuantity: number;
  UnitPrice: number;
}

export interface InboundsByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  }
}

export interface OutboundsByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  }
}


export interface Inbound {
  InboundDate:String, //Only Date
  InboundFolio:String,
  Container:String,
  PalletFolio:String,
  ItemCode:Number,
  SKU:Number,
  EAN:String,
  RAN:String,
  PartNumber:String,
  Equivalent:String,
  UnitOfMeasurement:String,
  Description:String,
  SNP:Number,
  PalletNumber:Number,
  UserPalletNumber:String,
  Invoice:String,
  Lot:String,
  PackingList:String,
  SerialNumber:String,
  Origin:String,
  Destination:String,
  InitWeight:Number,
  InitWeightUnit:String,
  FinalWeight:Number,
  FinalWeightUnit:String,
  TareWeight:Number,
  ExpirationDate:String,
  ManufatureDate:String,
  ExpirationDateAlert:Number, //Days
  ItemBlockingByExpiration:Number, //Days
  PurchaseOrder:String,
  Status:String, // Only Informative
  BoxesQuantity:Number,
  PartsQuantity:Number,
  TotalQuantity:Number,
  CustomerReference:String,
  Warehouse:String,
  Customer:String,
  UserEmployee_ID:Number,
  RegistrationDateAndTime:String //Date and Time
  IMMEX:Boolean,
  JOB:String,
  CDN:String
}

export interface InventoryByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  }
};

export interface LandingInterface {
  customer: string;
  landingType: landingType;
  ID: string;
  stages: [LandingStage];
  createdBy: string;
  partNumbers: [partNumber];
  createdAt: Date;
  updatedAt: Date;
}

type stageName = 'Collection' | 'Overland travel' | 'Origin customs crossing' | 'Oversea travel' | 'On customs agent warehouse' | 'Custom crossing' | 'On nacional transit to VLM' | 'On VLM warehouse' | 'On reception proccess';


export interface LandingStage {
  stageName: stageName;         // ej. "Collection", "Overland travel"
  confirmationDate: Date;                    // cuando se confirmó el stage
  requireDocs: boolean;      // si este stage requiere docs
  docValue: string,                          // tipo o nota del doc (ej. "PO,INV,BL")
  landingInformation: [StageInJourneyInformation]; // para qué landing types aplica y el orden
};

interface StageInJourneyInformation {
  landingType: string;
  stageOrder: number;
};

interface partNumber {
  partNumber: string;
  equivalent: string;
  totalParts: number;
  SNP: number;
  boxQuantity: number;
  Code: number;
  unitPrice: number;
  ajust:[],
  receivedQuantity: number;
};

export interface CatalogServerResponse {
  message: string;
  status: number;
  data: CatalogItems[];
}

export interface CurrentUser {
  username: string;
  role: string;
  area: string;
  customer: any;
  VMIToken: string;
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
