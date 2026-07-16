export interface GeneralOutbound {
  _id: {
    OutboundFolio: string;
    RequirementFolio: string;
    OutboundDate: Date;
    Customer: string;
  };
}

export interface ListOutbound {
  OutboundFolio: string;
  TotalQuantity: number;
  OutboundDate: Date;
  Container: string;
  SKU: number;
  EAN: string;
  PartNumber: string;
  PalletFolio: string;
  UserPalletNumber: string;
  Invoice: string;
  Lot: string;
  PackingList: string;
  SerialNumber: string;
  Origin: string;
  Destination: string;
}

export interface DetailOutbound {
  OutboundDate: Date;
  OutboundFolio: string;
  Container: string;
  PalletFolio: string;
  Location: string;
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
  PurchaseOrder: string;
  Status: string;
  BoxesQuantity: number;
  PartsQuantity: number;
  TotalQuantity: number; //!------------
  CustomerReference: string;
  Warehouse: string;
  Customer: string;
  UserEmployee_ID: number;
  RegistrationDateAndTime: Date; //Date and Time
  IMMEX: boolean;
  JOB: string;
  CDN: string;
}

export interface OutboundsByCustomerAndOtherData {
  _id: {
    Data: Date | String | Number;
  };
}
