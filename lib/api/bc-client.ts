// Stub for NVXAPI Business Central integration
// NVXAPI uses dynamic mapping-based endpoints on BC SaaS
// Auth: OAuth 2.0 via Microsoft Entra ID (client credentials)
// Base URL: https://api.businesscentral.dynamics.com/v2.0/{tenantId}/{environment}/api/navax/apiAutomation/v1.0/
// Data format: JSON over REST/OData v4

export interface CreatePORequest {
  vendorNumber: string
  orderDate: string
  lines: {
    itemNumber: string
    quantity: number
    unitCost: number
    dimensionCode?: string
  }[]
  notes?: string
}

export interface POFilters {
  status?: string
  vendorNumber?: string
  dateFrom?: string
  dateTo?: string
}

export interface ItemFilters {
  categoryCode?: string
  search?: string
  blocked?: boolean
}

export const bcClient = {
  /** Create a Purchase Order in BC via NVXAPI mapped endpoint */
  createPurchaseOrder: async (_order: CreatePORequest) => {
    // TODO: POST to BC /purchaseOrders
    // Headers: Authorization: Bearer {token}, Content-Type: application/json
    // Body maps RDMat order to BC Purchase Order structure
    throw new Error("BC integration not yet configured")
  },

  /** Retrieve Purchase Orders from BC with optional filters */
  getPurchaseOrders: async (_filters?: POFilters) => {
    // TODO: GET from BC /purchaseOrders?$filter=...
    // Map BC PO fields back to RDMat Order structure
    throw new Error("BC integration not yet configured")
  },

  /** Retrieve items (products) from BC item catalog */
  getItems: async (_filters?: ItemFilters) => {
    // TODO: GET from BC /items?$filter=...
    // Map BC Item fields to RDMat Product structure
    throw new Error("BC integration not yet configured")
  },

  /** Retrieve vendor list from BC */
  getVendors: async () => {
    // TODO: GET from BC /vendors
    throw new Error("BC integration not yet configured")
  },

  /** Retrieve dimension values (cost centers) from BC */
  getDimensions: async () => {
    // TODO: GET from BC /dimensionValues?$filter=dimensionCode eq 'KOSTENSTELLE'
    throw new Error("BC integration not yet configured")
  },

  /** Test the BC connection */
  testConnection: async () => {
    // TODO: GET from BC /companies to verify credentials
    return { connected: false, message: "BC-Integration nicht konfiguriert" }
  },
}
