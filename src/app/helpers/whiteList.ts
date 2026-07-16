const SKIP_AUTH_URLS = [
  // 'auth/login',
  'auth/refresh',

  '/Inbound/GetInboundsByWarehouseAndContainer',
  '/Inbound/GetInboundsDetails',
  '/Inbound/GetInboundsDetailsByCustomers',
  '/Inbound/GetInboundsByCustomerAndPartNumber',

  '/Outbound/GetOutboundsByWarehouseAndContainer',
  '/Outbound/GetOutboundsDetails',
  '/Outbound/GetOutboundsDetailsByCustomer',
  '/Outbound/GetOutboundsByCustomerAndPartNumber',

  '/Inventory/GetInventoryByWarehouseAndCustomer',
  '/Inventory/GetInventoryDetails',
  '/Inventory/GetInventoryDetailsByCustomers',
  '/Inventory/GetInventoryForHOVO',

  '/Catalog/GetSimplifiedCustomerCatalog',

  '/ASN/GetASNForHOVO',
];

export function shouldSkipAuth(url: string): boolean {
  return SKIP_AUTH_URLS.some((endpoint) => url.includes(endpoint));
}
