export interface GeneralInbound {
  _id: {
    InboundFolio: string;
    RequirementFolio: string;
    InboundDate: Date;
    Customer: string;
  };
}
export interface ListInbound {
  InboundFolio: string;
  TotalQuantity: number;
  InboundDate: Date;
  Container: string;
  PalletFolio: string;
  UserPalletNumber: string;
  SKU: number;
  EAN: string;
  PartNumber: string;
  Invoice: string;
  Lot: string;
  PackingList: string;
  SerialNumber: string;
  Origin: string;
  Destination: string;
}

export interface DetailInbound {
  InboundDate: Date; //Only Date
  InboundFolio: string;
  Container: string;
  PalletFolio: string;
  ItemCode: number;
  SKU: number;
  EAN: string;
  RAN: string;
  PartNumber: string;
  Equivalent: string;
  Description: string;
  SNP: number;
  PalletNumber: number;
  UserPalletNumber: string;
  Invoice: string;
  Lot: string;
  PackingList: string;
  SerialNumber: string;
  Origin: string;
  Destination: string;
  InitWeight: number;
  InitWeightUnit: string;
  FinalWeight: number;
  FinalWeightUnit: string;
  TareWeight: number;
  ExpirationDate: Date;
  ManufatureDate: Date;
  ExpirationDateAlert: number; //Days
  ItemBlockingByExpiration: number; //Days
  PurchaseOrder: string;
  Status: string; // Only Informative
  BoxesQuantity: number;
  PartsQuantity: number;
  TotalQuantity: number;
  CustomerReference: string;
  Warehouse: string;
  Customer: string;
  UserEmployee_ID: number;
  RegistrationDateAndTime: Date; //Date and Time
  IMMEX: boolean;
  JOB: string;
  CDN: string;
}

export interface InboundsByCustomerAndOtherData {
  _id: {
    Data: Date | String | Number;
  };
}

export interface Inbound {
  InboundDate: String; //Only Date
  InboundFolio: String;
  Container: String;
  PalletFolio: String;
  ItemCode: Number;
  SKU: Number;
  EAN: String;
  RAN: String;
  PartNumber: String;
  Equivalent: String;
  UnitOfMeasurement: String;
  Description: String;
  SNP: Number;
  PalletNumber: Number;
  UserPalletNumber: String;
  Invoice: String;
  Lot: String;
  PackingList: String;
  SerialNumber: String;
  Origin: String;
  Destination: String;
  InitWeight: Number;
  InitWeightUnit: String;
  FinalWeight: Number;
  FinalWeightUnit: String;
  TareWeight: Number;
  ExpirationDate: String;
  ManufatureDate: String;
  ExpirationDateAlert: Number; //Days
  ItemBlockingByExpiration: Number; //Days
  PurchaseOrder: String;
  Status: String; // Only Informative
  BoxesQuantity: Number;
  PartsQuantity: Number;
  TotalQuantity: Number;
  CustomerReference: String;
  Warehouse: String;
  Customer: String;
  UserEmployee_ID: Number;
  RegistrationDateAndTime: String; //Date and Time
  IMMEX: Boolean;
  JOB: String;
  CDN: String;
}
