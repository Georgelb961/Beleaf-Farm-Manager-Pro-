import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { DashboardOverview } from './components/Dashboard/DashboardOverview';
import { TowersList } from './components/Towers/TowersList';
import { CropsList } from './components/Crops/CropsList';
import { AlertsList } from './components/Alerts/AlertsList';
import { HarvestManagement } from './components/Harvest/HarvestManagement';
import { MaintenanceSchedule } from './components/Maintenance/MaintenanceSchedule';
import { ImportExportModal } from './components/ImportExport/ImportExportModal';
import { mockTowers, mockCrops, mockHarvests, mockMaintenanceTasks, mockAlerts, mockSales, mockExpenses } from './data/mockData';
import { Alert, Tower, Crop, Harvest, MaintenanceTask, Sale, Expense } from './types/farm';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [towers, setTowers] = useState<Tower[]>(mockTowers);
  const [crops, setCrops] = useState<Crop[]>(mockCrops);
  const [harvests, setHarvests] = useState<Harvest[]>(mockHarvests);
  const [maintenanceTasks, setMaintenanceTasks] = useState<MaintenanceTask[]>(mockMaintenanceTasks);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [sales, setSales] = useState<Sale[]>(mockSales);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showImportExport, setShowImportExport] = useState(false);

  const activeAlerts = alerts.filter(alert => !alert.resolved);

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
  };

  const handleAddTower = () => {
    alert('Add Tower functionality - This would open a form to add a new tower');
  };

  const handleAddCrop = () => {
    alert('Add Crop functionality - This would open a form to add a new crop');
  };

  const handleAddHarvest = () => {
    alert('Record Harvest functionality - This would open a form to record a new harvest');
  };

  const handleAddMaintenanceTask = () => {
    alert('Add Maintenance Task functionality - This would open a form to add a new maintenance task');
  };

  const handleImportTowers = (importedTowers: Tower[]) => {
    setTowers(importedTowers);
  };

  const handleImportCrops = (importedCrops: Crop[]) => {
    setCrops(importedCrops);
  };

  const handleImportHarvests = (importedHarvests: Harvest[]) => {
    setHarvests(importedHarvests);
  };

  const handleImportMaintenance = (importedTasks: MaintenanceTask[]) => {
    setMaintenanceTasks(importedTasks);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardOverview 
            towers={towers} 
            crops={crops} 
            alerts={activeAlerts}
            harvests={harvests}
            sales={sales}
            expenses={expenses}
          />
        );
      case 'towers':
        return (
          <TowersList 
            towers={towers} 
            onAddTower={handleAddTower}
            onImportExport={() => setShowImportExport(true)}
          />
        );
      case 'crops':
        return (
          <CropsList 
            crops={crops} 
            onAddCrop={handleAddCrop}
            onImportExport={() => setShowImportExport(true)}
          />
        );
      case 'alerts':
        return <AlertsList alerts={alerts} onResolveAlert={handleResolveAlert} />;
      case 'harvest':
        return (
          <HarvestManagement 
            harvests={harvests}
            onAddHarvest={handleAddHarvest}
            onImportExport={() => setShowImportExport(true)}
          />
        );
      case 'maintenance':
        return (
          <MaintenanceSchedule 
            tasks={maintenanceTasks}
            onAddTask={handleAddMaintenanceTask}
            onImportExport={() => setShowImportExport(true)}
          />
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
                <p className="text-gray-600">Comprehensive farm performance analytics</p>
              </div>
              <button 
                onClick={() => setShowImportExport(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span>Import/Export</span>
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-500">Advanced analytics dashboard coming soon...</p>
              <p className="text-sm text-gray-400 mt-2">Will include yield analysis, growth trends, and performance metrics</p>
            </div>
          </div>
        );
      case 'schedule':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Farm Schedule</h2>
                <p className="text-gray-600">Planting and harvest scheduling</p>
              </div>
              <button 
                onClick={() => setShowImportExport(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span>Import/Export</span>
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-500">Schedule management features coming soon...</p>
              <p className="text-sm text-gray-400 mt-2">Will include planting schedules, harvest planning, and crop rotation</p>
            </div>
          </div>
        );
      default:
        return <DashboardOverview towers={towers} crops={crops} alerts={activeAlerts} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col">
        <Header 
          onNotificationClick={() => setShowNotifications(!showNotifications)}
          alertCount={activeAlerts.length}
        />
        
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {showNotifications && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-end z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-96 max-h-[80vh] overflow-y-auto mt-16 mr-4">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <span className="sr-only">Close</span>
                  ×
                </button>
              </div>
            </div>
            <div className="p-4">
              {activeAlerts.length > 0 ? (
                <div className="space-y-3">
                  {activeAlerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(alert.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No new notifications</p>
              )}
            </div>
          </div>
        </div>
      )}

      <ImportExportModal
        isOpen={showImportExport}
        onClose={() => setShowImportExport(false)}
        towers={towers}
        crops={crops}
        harvests={harvests}
        maintenanceTasks={maintenanceTasks}
        onImportTowers={handleImportTowers}
        onImportCrops={handleImportCrops}
        onImportHarvests={handleImportHarvests}
        onImportMaintenance={handleImportMaintenance}
      />
    </div>
  );
}

export default App;