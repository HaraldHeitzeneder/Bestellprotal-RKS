// ── Enums ──

export enum Role {
  ADMIN = "ADMIN",
  APPROVER = "APPROVER",
  REQUESTER = "REQUESTER",
  VIEWER = "VIEWER",
}

export enum OrderStatus {
  ENTWURF = "ENTWURF",
  GENEHMIGUNG_AUSSTEHEND = "GENEHMIGUNG_AUSSTEHEND",
  GENEHMIGT = "GENEHMIGT",
  ABGELEHNT = "ABGELEHNT",
  IN_BEARBEITUNG = "IN_BEARBEITUNG",
  GELIEFERT = "GELIEFERT",
  STORNIERT = "STORNIERT",
}

export enum Priority {
  STANDARD = "STANDARD",
  PRIORITAET = "PRIORITAET",
  DRINGEND = "DRINGEND",
  NOTFALL = "NOTFALL",
}

export enum Unit {
  STUECK = "STUECK",
  BOX = "BOX",
  PACKUNG = "PACKUNG",
  FLASCHE = "FLASCHE",
  KARTON = "KARTON",
  ROLLE = "ROLLE",
  DOSE = "DOSE",
  PAAR = "PAAR",
}

export enum VehicleType {
  RTW = "RTW",
  NEF = "NEF",
  KTW = "KTW",
  ITW = "ITW",
  ALLGEMEIN = "ALLGEMEIN",
}

export enum Frequency {
  WOECHENTLICH = "WOECHENTLICH",
  ZWEIWOECHENTLICH = "ZWEIWOECHENTLICH",
  MONATLICH = "MONATLICH",
}

export enum ApprovalStepStatus {
  AUSSTEHEND = "AUSSTEHEND",
  GENEHMIGT = "GENEHMIGT",
  ABGELEHNT = "ABGELEHNT",
}

// ── Interfaces ──

export interface User {
  id: string
  entraId: string
  email: string
  name: string
  avatarUrl?: string
  role: Role
  stationId: string
  costCenterId: string
}

export interface Station {
  id: string
  code: string
  name: string
  address: string
  isActive: boolean
}

export interface CostCenter {
  id: string
  code: string
  name: string
  budgetTotal: number
  budgetUsed: number
  stationId: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  parentId: string | null
  sortOrder: number
}

export interface Product {
  id: string
  sku: string
  name: string
  description: string
  unitPrice: number
  unit: Unit
  packSize: string
  categoryId: string
  imageUrl: string
  isActive: boolean
  supplierName: string
  articleNumberSupplier: string
  stockStatus?: "available" | "low" | "unavailable"
}

export interface Bundle {
  id: string
  name: string
  description: string
  vehicleType: VehicleType
  items: BundleItem[]
}

export interface BundleItem {
  productId: string
  quantity: number
  isRequired: boolean
}

export interface CartItem {
  product: Product
  quantity: number
  notes?: string
  bundleId?: string
  bundleName?: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  stationId: string
  costCenterId: string
  status: OrderStatus
  priority: Priority
  items: OrderItem[]
  totalAmount: number
  notes?: string
  createdAt: string
  submittedAt?: string
  approvedAt?: string
  approvedBy?: string
  deliveryDate?: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productSku: string
  quantity: number
  unitPrice: number
  totalPrice: number
  notes?: string
}

export interface ApprovalStep {
  id: string
  orderId: string
  stepOrder: number
  approverName: string
  approverRole: string
  status: ApprovalStepStatus
  comment?: string
  decidedAt?: string
}

export interface RecurringOrder {
  id: string
  name: string
  frequency: Frequency
  templateItems: { productId: string; quantity: number }[]
  stationId: string
  costCenterId: string
  isActive: boolean
  nextRunDate: string
}

export interface DashboardStats {
  openOrders: number
  monthlySpend: number
  monthlySpendTrend: number
  pendingApprovals: number
  deliveriesThisWeek: number
  topProducts: { productId: string; productName: string; quantity: number; spend: number }[]
  spendByCategory: { category: string; amount: number }[]
  spendByCostCenter: { costCenter: string; amount: number }[]
  orderTrend: { month: string; orders: number; spend: number }[]
}

// ── Label helpers ──

export const unitLabels: Record<Unit, string> = {
  [Unit.STUECK]: "Stk.",
  [Unit.BOX]: "Box",
  [Unit.PACKUNG]: "Pkg.",
  [Unit.FLASCHE]: "Fl.",
  [Unit.KARTON]: "Krt.",
  [Unit.ROLLE]: "Rolle",
  [Unit.DOSE]: "Dose",
  [Unit.PAAR]: "Paar",
}

export const statusLabels: Record<OrderStatus, string> = {
  [OrderStatus.ENTWURF]: "Entwurf",
  [OrderStatus.GENEHMIGUNG_AUSSTEHEND]: "Ausstehend",
  [OrderStatus.GENEHMIGT]: "Genehmigt",
  [OrderStatus.ABGELEHNT]: "Abgelehnt",
  [OrderStatus.IN_BEARBEITUNG]: "In Bearbeitung",
  [OrderStatus.GELIEFERT]: "Geliefert",
  [OrderStatus.STORNIERT]: "Storniert",
}

export const priorityLabels: Record<Priority, string> = {
  [Priority.STANDARD]: "Standard",
  [Priority.PRIORITAET]: "Prioritaet",
  [Priority.DRINGEND]: "Dringend",
  [Priority.NOTFALL]: "Notfall",
}

export const vehicleTypeLabels: Record<VehicleType, string> = {
  [VehicleType.RTW]: "RTW",
  [VehicleType.NEF]: "NEF",
  [VehicleType.KTW]: "KTW",
  [VehicleType.ITW]: "ITW",
  [VehicleType.ALLGEMEIN]: "Allgemein",
}

export const frequencyLabels: Record<Frequency, string> = {
  [Frequency.WOECHENTLICH]: "Woechentlich",
  [Frequency.ZWEIWOECHENTLICH]: "Zweiwoechentlich",
  [Frequency.MONATLICH]: "Monatlich",
}

export type StatusVariant = "default" | "success" | "warning" | "destructive" | "muted"

export const statusToVariant: Record<OrderStatus, StatusVariant> = {
  [OrderStatus.ENTWURF]: "muted",
  [OrderStatus.GENEHMIGUNG_AUSSTEHEND]: "warning",
  [OrderStatus.GENEHMIGT]: "success",
  [OrderStatus.ABGELEHNT]: "destructive",
  [OrderStatus.IN_BEARBEITUNG]: "default",
  [OrderStatus.GELIEFERT]: "success",
  [OrderStatus.STORNIERT]: "muted",
}

export const priorityToVariant: Record<Priority, StatusVariant> = {
  [Priority.STANDARD]: "muted",
  [Priority.PRIORITAET]: "default",
  [Priority.DRINGEND]: "warning",
  [Priority.NOTFALL]: "destructive",
}
