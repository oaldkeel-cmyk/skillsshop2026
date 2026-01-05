
export enum UserRole {
  ADMIN = 'ADMIN',
  TECHNICIAN = 'TECHNICIAN',
  USER = 'USER'
}

export interface UserPermissions {
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canViewReports: boolean;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  permissions: UserPermissions;
}

export interface SparePartItem {
  id: string;
  name: string;
  sku: string;
  serialNumber: string;
  price: number;
}

export interface MaintenanceItem {
  id: string;
  type: string;
  brand: string;
  accessories: string;
  faults: string;
  status: 'pending' | 'in-progress' | 'completed' | 'not-repaired' | 'delivered';
  progress: number;
  repairs: string;
  notes: string;
  spareParts: string; 
  sparePartsID: string; 
  sparePartsList: SparePartItem[];
  repairPrice: number;
  partsPrice: number;
  pointsRedeemed?: number;
}

export interface DeviceRecord {
  id: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerMobile: string;
  items: MaintenanceItem[];
  daysInShop: number;
}

export interface PurchaseItem {
  id: string;
  deviceType: string;
  brand: string;
  cpu: string;
  ram: string;
  hdd: string;
  specs: string;
  accessories: string;
  price: number;
  expectedSalePrice: number;
  isSold: boolean;
  isAsset?: boolean;
}

export interface AssetRecord {
  id: string;
  date: string;
  referenceNumber: string;
  items: AssetItem[];
}

export interface AssetItem extends PurchaseItem {
  disposition: 'sale' | 'use';
  assignedTo?: string;
}

export interface PurchaseRecord {
  id: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerMobile: string;
  customerID: string;
  totalPrice: number;
  items: PurchaseItem[];
}

export interface SaleRecord {
  id: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerMobile: string;
  price: number;
  paymentType: 'Cash' | 'Network';
  items: SaleItem[];
  pointsRedeemed?: number;
}

export interface SaleItem {
  purchaseItemId: string;
  deviceInfo: string;
  purchasePrice: number;
  price: number;
}

export interface MaintenanceOptions {
  types: string[];
  brands: string[];
  faults: string[];
  accessories: string[];
  cpus: string[];
  rams: string[];
  hdds: string[];
}

export interface LoyaltyConfig {
  enabled: boolean;
  pointsPerRiyal: number;
  redemptionValue: number;
}

export interface AppSettings {
  shopName: string;
  shopLogo: string;
  taxNumber: string;
  language: 'ar' | 'en';
  locationUrl: string;
  websiteUrl: string;
  contactNumber: string;
  workingHours: string;
  msgReceived: string;
  msgFixed: string;
  msgNotFixed: string;
  maintenanceOptions: MaintenanceOptions;
  loyalty: LoyaltyConfig;
}
