export interface GeneralInventory {
  _id: {
    PartNumber: string;
    Customer: string;
  };
  StockTotal: number;
  ReservedStock: number;
}

export interface ListInventory {
  SKU: number;
  EAN: string;
  InboundDate: string;
  Stock: number;
  PartNumber: string;
  Description: string;
  Invoice: string;
  Lot: string;
  PackingList: string;
  SerialNumber: string;
  Origin: string;
  Destination: string;
  Status: string;
  //
}

export interface DetailInventory {
  ItemCode: number;
  SKU: number;
  EAN: string;
  RAN: string;
  InboundDate: string;
  PartNumber: string;
  Equivalent: string;
  Description: string;
  SNP: number;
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
  ExpirationDate: Date;
  ManufatureDate: Date;
  ExpirationDateAlert: Date;
  ItemBlockingByExpiration: Date;
  PurchaseOrder: string;
  Stock: number;
  Warehouse: string;
  Customer: string;
  Location: string;
  IMMEX: boolean;
  JOB: string;
  CDN: string;
  Status: string;
}

export interface InventoryForHovo {
  _id: {
    PalletNumber: String;
    Lot: String;
    PartNumber: String;
    Load: String;
    PurchaseOrder: String;
    Equivalent: String;
    Grade: String;
    Description: String;
    Container: String;
    Folio: String;
  };
  TotalKG: Number;
  TotalLB: Number;
  Serials: String[];
  result: {
    WeightUnit: String;
    SlitWidth: Number;
    SlitWidthUnit: String;
  };
  Status: String;
  Date: Date;
}

export interface InventoryForHOVOResponse {
  message: String;
  status: Number;
  data: InventoryForHovo[];
}

export interface InventoryByCustomerAndOtherData {
  _id: {
    Data: Date | String | Number;
  };
}
