import React, { useState } from 'react';
import { X, Download, Upload, FileText } from 'lucide-react';
import { 
  exportTowersToCSV, 
  exportCropsToCSV, 
  exportHarvestsToCSV, 
  exportMaintenanceToCSV,
  parseTowersFromCSV,
  parseCropsFromCSV,
  parseHarvestsFromCSV,
  parseMaintenanceFromCSV,
  downloadCSV,
  towerCsvTemplate,
  cropCsvTemplate,
  harvestCsvTemplate,
  maintenanceCsvTemplate
} from '../../utils/csvUtils';
import { Tower, Crop, Harvest, MaintenanceTask } from '../../types/farm';

interface ImportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  towers: Tower[];
  crops: Crop[];
  harvests: Harvest[];
  maintenanceTasks: MaintenanceTask[];
  onImportTowers: (towers: Tower[]) => void;
  onImportCrops: (crops: Crop[]) => void;
  onImportHarvests: (harvests: Harvest[]) => void;
  onImportMaintenance: (tasks: MaintenanceTask[]) => void;
}

export const ImportExportModal: React.FC<ImportExportModalProps> = ({
  isOpen,
  onClose,
  towers,
  crops,
  harvests,
  maintenanceTasks,
  onImportTowers,
  onImportCrops,
  onImportHarvests,
  onImportMaintenance
}) => {
  const [activeTab, setActiveTab] = useState<'export' | 'import'>('export');
  const [importType, setImportType] = useState<'towers' | 'crops' | 'harvests' | 'maintenance'>('towers');

  if (!isOpen) return null;

  const handleExportAll = () => {
    const allData = {
      towers: exportTowersToCSV(towers),
      crops: exportCropsToCSV(crops),
      harvests: exportHarvestsToCSV(harvests),
      maintenance: exportMaintenanceToCSV(maintenanceTasks)
    };

    // Create a combined export with multiple sheets info
    const combinedContent = `# Beleaf Farm Management Pro - Complete Data Export
# Generated on: ${new Date().toLocaleString()}

# TOWERS DATA
${allData.towers}

# CROPS DATA  
${allData.crops}

# HARVESTS DATA
${allData.harvests}

# MAINTENANCE DATA
${allData.maintenance}`;

    downloadCSV(combinedContent, `beleaf-farm-complete-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportTowers = () => {
    const csvContent = exportTowersToCSV(towers);
    downloadCSV(csvContent, `towers-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportCrops = () => {
    const csvContent = exportCropsToCSV(crops);
    downloadCSV(csvContent, `crops-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportHarvests = () => {
    const csvContent = exportHarvestsToCSV(harvests);
    downloadCSV(csvContent, `harvests-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleExportMaintenance = () => {
    const csvContent = exportMaintenanceToCSV(maintenanceTasks);
    downloadCSV(csvContent, `maintenance-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleDownloadTemplate = () => {
    let template = '';
    let filename = '';
    
    switch (importType) {
      case 'towers':
        template = towerCsvTemplate;
        filename = 'towers-template.csv';
        break;
      case 'crops':
        template = cropCsvTemplate;
        filename = 'crops-template.csv';
        break;
      case 'harvests':
        template = harvestCsvTemplate;
        filename = 'harvests-template.csv';
        break;
      case 'maintenance':
        template = maintenanceCsvTemplate;
        filename = 'maintenance-template.csv';
        break;
    }
    
    downloadCSV(template, filename);
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const csvContent = e.target?.result as string;
      
      try {
        switch (importType) {
          case 'towers': {
            const towers = parseTowersFromCSV(csvContent);
            onImportTowers(towers);
            break;
          }
          case 'crops': {
            const crops = parseCropsFromCSV(csvContent);
            onImportCrops(crops);
            break;
          }
          case 'harvests': {
            const harvests = parseHarvestsFromCSV(csvContent);
            onImportHarvests(harvests);
            break;
          }
          case 'maintenance': {
            const tasks = parseMaintenanceFromCSV(csvContent);
            onImportMaintenance(tasks);
            break;
          }
        }
        alert(`${importType} imported successfully!`);
        onClose();
      } catch (error) {
        alert(`Error importing ${importType}: ${error}`);
      }
    };
    
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Import / Export Data</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveTab('export')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'export'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Download className="w-4 h-4 inline mr-2" />
              Export Data
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'import'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Upload className="w-4 h-4 inline mr-2" />
              Import Data
            </button>
          </div>

          {activeTab === 'export' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={handleExportAll}
                    className="p-4 border-2 border-green-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">Export All Data</h4>
                        <p className="text-sm text-gray-600">Complete farm data export</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleExportTowers}
                    className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-blue-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">Export Towers</h4>
                        <p className="text-sm text-gray-600">{towers.length} towers</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleExportCrops}
                    className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">Export Crops</h4>
                        <p className="text-sm text-gray-600">{crops.length} crops</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleExportHarvests}
                    className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-yellow-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">Export Harvests</h4>
                        <p className="text-sm text-gray-600">{harvests.length} harvests</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleExportMaintenance}
                    className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="w-6 h-6 text-purple-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">Export Maintenance</h4>
                        <p className="text-sm text-gray-600">{maintenanceTasks.length} tasks</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Import Data</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Data Type to Import
                  </label>
                  <select
                    value={importType}
                    onChange={(e) => setImportType(e.target.value as 'towers' | 'crops' | 'harvests' | 'maintenance')}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="towers">Towers</option>
                    <option value="crops">Crops</option>
                    <option value="harvests">Harvests</option>
                    <option value="maintenance">Maintenance Tasks</option>
                  </select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-blue-900 mb-2">Tank & Group Information</h4>
                  <div className="text-sm text-blue-800 space-y-1">
                    <p><strong>Tank 1:</strong> Groups A, B, C (Towers A1, A2, B1, B2, C1, C2)</p>
                    <p><strong>Tank 2:</strong> Groups D, E, F (Towers D1, D2, E1, E2, F1, F2)</p>
                    <p>Use the template to ensure proper formatting and tank assignments.</p>
                  </div>
                </div>

                <div className="flex space-x-4 mb-4">
                  <button
                    onClick={handleDownloadTemplate}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {importType} Template</span>
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload CSV File
                  </label>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileImport}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Upload a CSV file with {importType} data. Download the template first to see the required format.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};