import React from 'react';
import { Tower } from '../../types/farm';
import { Thermometer, Droplets, Activity, Wrench } from 'lucide-react';

interface TowerCardProps {
  tower: Tower;
  onClick: (tower: Tower) => void;
}

export const TowerCard: React.FC<TowerCardProps> = ({ tower, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'inactive': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const utilizationPercentage = (tower.currentPlants / tower.capacity) * 100;

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer hover:border-green-300"
      onClick={() => onClick(tower)}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{tower.name}</h3>
          <p className="text-sm text-gray-500">{tower.location}</p>
          <p className="text-xs text-gray-400">{tower.tank} • Group {tower.group}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(tower.status)}`}>
          {tower.status}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Plant Capacity</span>
            <span className="font-medium">{tower.currentPlants}/{tower.capacity}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${utilizationPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Thermometer className="w-4 h-4 text-red-500" />
            <div>
              <p className="text-xs text-gray-500">Temperature</p>
              <p className="text-sm font-medium">{tower.temperature}°C</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Humidity</p>
              <p className="text-sm font-medium">{tower.humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-green-500" />
            <div>
              <p className="text-xs text-gray-500">pH Level</p>
              <p className="text-sm font-medium">{tower.phLevel}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Wrench className="w-4 h-4 text-purple-500" />
            <div>
              <p className="text-xs text-gray-500">Nutrients</p>
              <p className="text-sm font-medium">{tower.nutrientLevel}%</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Last Maintenance: {new Date(tower.lastMaintenance).toLocaleDateString()}</span>
            <span>Next: {new Date(tower.nextMaintenance).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};