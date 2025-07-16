import React, { useState } from 'react';
import { Crop } from '../../types/farm';
import { CropCard } from './CropCard';
import { Plus, Filter, Search, Download } from 'lucide-react';

interface CropsListProps {
  crops: Crop[];
  onAddCrop: () => void;
  onImportExport: () => void;
}

export const CropsList: React.FC<CropsListProps> = ({ crops, onAddCrop, onImportExport }) => {
  const [filterStage, setFilterStage] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCrops = crops.filter(crop => {
    const matchesStage = filterStage === 'all' || crop.stage === filterStage;
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         crop.variety.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStage && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Crop Management</h2>
          <p className="text-gray-600">Track and manage your growing crops</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={onImportExport}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Import/Export</span>
          </button>
          
          <button 
            onClick={onAddCrop}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
          <Plus className="w-4 h-4" />
          <span>Add Crop</span>
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search crops..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="all">All Stages</option>
            <option value="seedling">Seedling</option>
            <option value="vegetative">Vegetative</option>
            <option value="flowering">Flowering</option>
            <option value="harvest">Ready to Harvest</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCrops.map((crop) => (
          <CropCard key={crop.id} crop={crop} />
        ))}
      </div>

      {filteredCrops.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No crops found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};