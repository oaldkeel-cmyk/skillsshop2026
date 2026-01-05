
import { User, UserRole, DeviceRecord } from './types';

export const MOCK_USERS: User[] = [
  { 
    id: '1', 
    name: 'مدير النظام (Admin)', 
    role: UserRole.ADMIN, 
    avatar: 'https://picsum.photos/seed/admin/100',
    permissions: { canAdd: true, canEdit: true, canDelete: true, canViewReports: true }
  },
  { 
    id: '2', 
    name: 'فني صيانة (Ahmed)', 
    role: UserRole.TECHNICIAN, 
    avatar: 'https://picsum.photos/seed/tech1/100',
    permissions: { canAdd: false, canEdit: true, canDelete: false, canViewReports: false }
  },
  { 
    id: '3', 
    name: 'موظف مبيعات (Sara)', 
    role: UserRole.USER, 
    avatar: 'https://picsum.photos/seed/user1/100',
    permissions: { canAdd: true, canEdit: false, canDelete: false, canViewReports: false }
  },
];

// Fix for line 37: Adding missing notes, sparePartsID, repairPrice, partsPrice and sparePartsList to comply with MaintenanceItem type
export const INITIAL_MAINTENANCE: DeviceRecord[] = [
  {
    id: 'm1',
    invoiceNumber: 'M-1001',
    date: '2023-10-25',
    customerName: 'محمد العتيبي',
    customerMobile: '0500000001',
    items: [
      {
        id: 'mi1',
        type: 'لابتوب',
        brand: 'HP',
        accessories: 'شاحن، حقيبة',
        status: 'in-progress',
        faults: 'توقف مفاجئ، ارتفاع حرارة',
        repairs: 'تنظيف المروحة',
        notes: '',
        spareParts: 'معجون حراري',
        // Added missing sparePartsID property
        sparePartsID: '',
        // Added missing sparePartsList property
        sparePartsList: [],
        progress: 45,
        repairPrice: 0,
        partsPrice: 0
      }
    ],
    daysInShop: 2
  }
];

export const TRANSLATIONS = {
  ar: {
    dashboard: 'لوحة التحكم',
    maintenance: 'الصيانة',
    buying: 'شراء أجهزة',
    selling: 'بيع أجهزة',
    reports: 'التقارير',
    settings: 'الإعدادات',
    invoice: 'رقم الفاتورة',
    date: 'التاريخ',
    customerName: 'اسم العميل',
    mobile: 'رقم الجوال',
    deviceType: 'نوع الجهاز',
    brand: 'الشركة المصنعة',
    accessories: 'الملحقات',
    faults: 'الأعطال',
    repairs: 'إجراءات الصيانة',
    spareParts: 'قطع الغيار',
    price: 'السعر',
    save: 'حفظ',
    print: 'طباعة',
    whatsapp: 'واتساب',
    status: 'الحالة',
    totalDevices: 'إجمالي الأجهزة',
    completed: 'مكتمل',
    inProgress: 'قيد العمل',
    search: 'بحث...',
    noStock: 'لا يوجد مخزون متاح',
    selectFromStock: 'اختر من المخزون',
    location: 'الموقع',
    hours: 'أوقات الدوام',
    contact: 'التواصل'
  },
  en: {
    dashboard: 'Dashboard',
    maintenance: 'Maintenance',
    buying: 'Purchase',
    selling: 'Sales',
    reports: 'Reports',
    settings: 'Settings',
    invoice: 'Invoice #',
    date: 'Date',
    customerName: 'Customer Name',
    mobile: 'Mobile #',
    deviceType: 'Device Type',
    brand: 'Brand',
    accessories: 'Accessories',
    faults: 'Faults',
    repairs: 'Repairs',
    spareParts: 'Spare Parts',
    price: 'Price',
    save: 'Save',
    print: 'Print',
    whatsapp: 'WhatsApp',
    status: 'Status',
    totalDevices: 'Total Devices',
    completed: 'Completed',
    inProgress: 'In Progress',
    search: 'Search...',
    noStock: 'No available stock',
    selectFromStock: 'Select from Stock',
    location: 'Location',
    hours: 'Hours',
    contact: 'Contact'
  }
};
