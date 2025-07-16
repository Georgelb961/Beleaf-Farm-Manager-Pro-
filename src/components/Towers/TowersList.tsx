import React, { useState } from 'react';
import { Tower } from '../../types/farm';
import { TowerCard } from './TowerCard';
import { TowerModal } from './TowerModal';
import { Plus, Filter, Download } from 'lucide-react';

interface TowersListProps {
  towers: Tower[];
  onAddTower: () => void;
  onImportExport: () => void;
}

export const TowersList: React.FC<TowersListProps> = ({ towers, onAddTower, onImportExport }) => {
  const [selectedTower, setSelectedTower] = useState<Tower | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterTank, setFilterTank] = useState<string>('all');
  const [filterGroup, setFilterGroup] = useState<string>('all');

  const filteredTowers = towers.filter(tower => {
    const matchesStatus = filterStatus === 'all' || tower.status === filterStatus;
    const matchesTank = filterTank === 'all' || tower.tank === filterTank;
    const matchesGroup = filterGroup === 'all' || tower.group === filterGroup;
    return matchesStatus && matchesTank && matchesGroup;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tower Management</h2>
          <p className="text-gray-600">Monitor and manage your vertical growing towers</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">All Towers</option>
              <option value="active">Active</option>
              <option value="maintenance">Maintenance</option>
              <option value="inactive">Inactive</option>
            </select>
            
            <select
              value={filterTank}
              onChange={(e) => setFilterTank(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">All Tanks</option>
              <option value="Tank 1">Tank 1</option>
              <option value="Tank 2">Tank 2</option>
            </select>
            
            <select
              value={filterGroup}
              onChange={(e) => setFilterGroup(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">All Groups</option>
              <option value="A">Group A</option>
              <option value="B">Group B</option>
              <option value="C">Group C</option>
              <option value="D">Group D</option>
              <option value="E">Group E</option>
              <option value="F">Group F</option>
            </select>
          </div>
          
          <button 
            onClick={onImportExport}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Import/Export</span>
          </button>
          
          <button 
            onClick={onAddTower}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Tower</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTowers.map((tower) => (
          <TowerCard
            key={tower.id}
            tower={tower}
            onClick={setSelectedTower}
          />
        ))}
      </div>

      {selectedTower && (
        <TowerModal
          tower={selectedTower}
          onClose={() => setSelectedTower(null)}
        />
      )}
    </div>
  );
};