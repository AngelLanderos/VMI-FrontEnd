export interface SpecialReportHOVOResponse {
  message: String;
  status: Number;
  data: SpecialReporHOVO[];
}

export interface HOVOExcelReport {
  PalletNumber: String;
  Lot: String;
  PartNumber: String;
  Load: String;
  PurchaseOrder: String;
  Equivalent: String;
  Grade: String;
  Description: String;
  Container: String;
  Date: Date;
  Folio: String;
  TotalKG: Number;
  Unit: String;
  TotalLB: Number;
  Rolls: String;
  RollsQty: Number;
  WeightUnit: String;
  SlitWidth: Number;
  SlitWidthUnit: String;
  Status: String;
  Carrier: String;
  RequirementFolio: String;
  DonaldsonPO: String;
  ShipDate: Date | String;
  ShippingTo: String;
}

export interface SpecialReporHOVO {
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
    Date: Date;
    Folio: String;
    WeightUnit: String;
    SlitWidth: Number;
    SlitWidthUnit: String;
    RequirementFolio: String;
    DeliveryDate: Date;
    CustomerPO: String;
    ShipTo: String;
  };
  TotalKG: Number;
  TotalLB: Number;
  Serials: String[];
  Status: String;
}

export interface HOVOExcelReport {
  PalletNumber: String;
  Lot: String;
  PartNumber: String;
  Load: String;
  PurchaseOrder: String;
  Equivalent: String;
  Grade: String;
  Description: String;
  Container: String;
  Date: Date;
  Folio: String;
  TotalKG: Number;
  Unit: String;
  TotalLB: Number;
  Rolls: String;
  RollsQty: Number;
  WeightUnit: String;
  SlitWidth: Number;
  SlitWidthUnit: String;
  Status: String;
  Carrier: String;
  RequirementFolio: String;
  DonaldsonPO: String;
  ShipDate: Date | String;
  ShippingTo: String;
}

export interface ASNForHovo {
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
    Date: Date;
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
}

export interface ASNForHOVOResponse {
  message: String;
  status: Number;
  data: SpecialReporHOVO[];
}

export interface ASNForHovo {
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
    Date: Date;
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
}
