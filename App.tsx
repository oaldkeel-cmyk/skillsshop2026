
import React, { useState, useEffect } from 'react';
import { User, UserRole, DeviceRecord, PurchaseRecord, SaleRecord, AppSettings, PurchaseItem, AssetRecord } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import MaintenanceForm from './components/Maintenance/MaintenanceForm';
import TechnicianPortal from './components/Maintenance/TechnicianPortal';
import PurchaseForm from './components/Purchase/PurchaseForm';
import AssetForm from './components/Assets/AssetForm';
import SalesForm from './components/Sales/SalesForm';
import Reports from './components/Reports';
import SettingsView from './components/SettingsView';
import { INITIAL_MAINTENANCE, MOCK_USERS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('appUsers');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });
  const [maintenanceRecords, setMaintenanceRecords] = useState<DeviceRecord[]>([]);
  const [purchaseRecords, setPurchaseRecords] = useState<PurchaseRecord[]>([]);
  const [assetRecords, setAssetRecords] = useState<AssetRecord[]>([]);
  const [saleRecords, setSaleRecords] = useState<SaleRecord[]>([]);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('appSettings');
    return saved ? JSON.parse(saved) : {
      shopName: 'Skills Shop - سكيلز شوب',
      shopLogo: 'https://picsum.photos/seed/skills/200',
      taxNumber: '310000000000003',
      language: 'ar',
      locationUrl: 'https://maps.google.com',
      websiteUrl: 'https://skillsshop.com',
      contactNumber: '0500000000',
      workingHours: '9 AM - 10 PM',
      msgReceived: 'تم استلام جهازك بنجاح وسنقوم بفحصه وإفادتك قريباً.',
      msgFixed: 'تم إصلاح جهازك بنجاح وهو جاهز للاستلام الآن.',
      msgNotFixed: 'نعتذر منك، لم نتمكن من إصلاح الجهاز نظراً لعدم توفر قطع الغيار.',
      maintenanceOptions: {
        types: ['لابتوب', 'جوال', 'تابلت', 'طابعة', 'بلايستيشن'],
        brands: ['Apple', 'Samsung', 'HP', 'Dell', 'Lenovo', 'Sony'],
        faults: ['كسر شاشة', 'تغيير بطارية', 'تعليق نظام', 'منفذ شحن', 'حرارة عالية'],
        accessories: ['شاحن', 'حقيبة', 'كرتون', 'ماوس', 'كيبل'],
        cpus: ['Core i3', 'Core i5', 'Core i7', 'Core i9', 'Ryzen 5', 'Ryzen 7', 'M1', 'M2'],
        rams: ['4GB', '8GB', '16GB', '32GB', '64GB'],
        hdds: ['128GB SSD', '256GB SSD', '512GB SSD', '1TB SSD', '1TB HDD']
      },
      loyalty: {
        enabled: true,
        pointsPerRiyal: 0.1,
        redemptionValue: 1
      }
    };
  });

  useEffect(() => {
    const storedMaintenance = localStorage.getItem('maintenance');
    if (storedMaintenance) setMaintenanceRecords(JSON.parse(storedMaintenance));
    const storedPurchases = localStorage.getItem('purchases');
    if (storedPurchases) setPurchaseRecords(JSON.parse(storedPurchases));
    const storedAssets = localStorage.getItem('assets');
    if (storedAssets) setAssetRecords(JSON.parse(storedAssets));
    const storedSales = localStorage.getItem('sales');
    if (storedSales) setSaleRecords(JSON.parse(storedSales));
  }, []);

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    localStorage.setItem('appUsers', JSON.stringify(users));
  }, [settings, users]);

  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const handleLogin = (user: User) => setCurrentUser(user);
  const handleLogout = () => setCurrentUser(null);

  const addMaintenance = (record: DeviceRecord) => {
    setMaintenanceRecords(prev => {
      const updated = [record, ...prev];
      saveToStorage('maintenance', updated);
      return updated;
    });
  };

  const updateFullMaintenanceRecord = (record: DeviceRecord) => {
    setMaintenanceRecords(prev => {
      const updated = prev.map(r => r.id === record.id ? record : r);
      saveToStorage('maintenance', updated);
      return updated;
    });
  };

  const updateMaintenance = (recordId: string, itemId: string, updates: any) => {
    setMaintenanceRecords(prev => {
      const updated = prev.map(r => {
        if (r.id === recordId) {
          return {
            ...r,
            items: r.items.map(it => it.id === itemId ? { ...it, ...updates } : it)
          };
        }
        return r;
      });
      saveToStorage('maintenance', updated);
      return updated;
    });
  };

  const addPurchase = (record: PurchaseRecord) => {
    setPurchaseRecords(prev => {
      const exists = prev.find(p => p.id === record.id);
      const updated = exists 
        ? prev.map(p => p.id === record.id ? record : p)
        : [record, ...prev];
      saveToStorage('purchases', updated);
      return updated;
    });
  };

  const addAsset = (record: AssetRecord) => {
    setAssetRecords(prev => {
      const exists = prev.find(p => p.id === record.id);
      const updated = exists 
        ? prev.map(p => p.id === record.id ? record : p)
        : [record, ...prev];
      saveToStorage('assets', updated);
      return updated;
    });
  };

  const addSale = (record: SaleRecord) => {
    setSaleRecords(prev => {
      const updated = [record, ...prev];
      saveToStorage('sales', updated);
      return updated;
    });
    
    setPurchaseRecords(prev => {
      const updated = prev.map(p => ({
        ...p,
        items: p.items.map(item => record.items.some(si => si.purchaseItemId === item.id) ? { ...item, isSold: true } : item)
      }));
      saveToStorage('purchases', updated);
      return updated;
    });

    setAssetRecords(prev => {
      const updated = prev.map(ar => ({
        ...ar,
        items: ar.items.map(item => record.items.some(si => si.purchaseItemId === item.id) ? { ...item, isSold: true } : item)
      }));
      saveToStorage('assets', updated);
      return updated;
    });
  };

  const addUser = (user: User) => {
    setUsers(prev => {
      const updated = [...prev, user];
      saveToStorage('appUsers', updated);
      return updated;
    });
  };

  const deleteUser = (userId: string) => {
    if (currentUser?.id === userId) {
      alert("لا يمكنك حذف حسابك الحالي!");
      return;
    }
    if (window.confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
      setUsers(prev => {
        const updated = prev.filter(u => u.id !== userId);
        saveToStorage('appUsers', updated);
        return updated;
      });
    }
  };

  const availableStock: PurchaseItem[] = [
    ...purchaseRecords.flatMap(p => p.items.filter(i => !i.isSold)),
    ...assetRecords.flatMap(ar => ar.items.filter(i => !i.isSold && i.disposition === 'sale'))
  ];

  if (!currentUser) {
    return <Login onLogin={handleLogin} currentLang={settings.language} onLangChange={(l) => setSettings({...settings, language: l})} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            maintenance={maintenanceRecords} 
            purchases={purchaseRecords} 
            sales={saleRecords} 
            settings={settings} 
            user={currentUser}
            onUpdateMaintenance={updateMaintenance}
          />
        );
      case 'maintenance':
        return <MaintenanceForm onAdd={addMaintenance} onUpdate={updateFullMaintenanceRecord} settings={settings} records={maintenanceRecords} user={currentUser} onSettingsChange={setSettings} />;
      case 'tech':
        return <TechnicianPortal records={maintenanceRecords} onUpdate={updateMaintenance} settings={settings} sales={saleRecords} />;
      case 'purchase':
        return <PurchaseForm onAdd={addPurchase} settings={settings} records={purchaseRecords} user={currentUser} onSettingsChange={setSettings} />;
      case 'assets':
        if (currentUser.role !== UserRole.ADMIN) {
          setActiveTab('dashboard');
          return null;
        }
        return <AssetForm onAdd={addAsset} settings={settings} records={assetRecords} user={currentUser} onSettingsChange={setSettings} users={users} />;
      case 'sales':
        return <SalesForm onAdd={addSale} settings={settings} records={saleRecords} stock={availableStock} user={currentUser} maintenance={maintenanceRecords} />;
      case 'reports':
        return <Reports maintenance={maintenanceRecords} purchases={purchaseRecords} assetRecords={assetRecords} sales={saleRecords} settings={settings} />;
      case 'settings':
        return <SettingsView settings={settings} onSave={setSettings} users={users} onUsersSave={setUsers} onAddUser={addUser} onDeleteUser={deleteUser} currentUser={currentUser} />;
      default:
        return <Dashboard maintenance={maintenanceRecords} purchases={purchaseRecords} sales={saleRecords} settings={settings} user={currentUser} onUpdateMaintenance={updateMaintenance} />;
    }
  };

  return (
    <div className={`flex min-h-screen bg-gray-100 ${settings.language === 'ar' ? 'rtl' : 'ltr'}`} dir={settings.language === 'ar' ? 'rtl' : 'ltr'}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} user={currentUser} lang={settings.language} />
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{settings.shopName}</h1>
            <p className="text-sm text-gray-500">{new Date().toLocaleDateString(settings.language === 'ar' ? 'ar-SA' : 'en-US')}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">{currentUser.role}</span>
            <img src={currentUser.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
