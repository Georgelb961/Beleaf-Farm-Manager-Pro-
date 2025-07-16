import React from 'react';
import { Tower } from '../../types/farm';
import { X, Thermometer, Droplets, Activity, Wrench, Calendar, MapPin } from 'lucide-react';

interface TowerModalProps {
  tower: Tower;
  onClose: () => void;
}

export const TowerModal: React.FC<TowerModalProps> = ({ tower, onClose }) => {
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{tower.name}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{tower.location}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{tower.tank}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">Group {tower.group}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(tower.status)}`}>
              {tower.status}
            </span>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Plant Capacity</h3>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Current Plants</span>
              <span className="font-medium">{tower.currentPlants}/{tower.capacity} ({utilizationPercentage.toFixed(1)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${utilizationPercentage}%` }}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Environmental Conditions</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
                <Thermometer className="w-6 h-6 text-red-500" />
                <div>
                  <p className="text-sm text-gray-600">Temperature</p>
                  <p className="text-xl font-bold text-gray-900">{tower.temperature}°C</p>
                  <p className="text-xs text-gray-500">Optimal: 20-24°C</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <Droplets className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Humidity</p>
                  <p className="text-xl font-bold text-gray-900">{tower.humidity}%</p>
                  <p className="text-xs text-gray-500">Optimal: 60-70%</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                <Activity className="w-6 h-6 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">pH Level</p>
                  <p className="text-xl font-bold text-gray-900">{tower.phLevel}</p>
                  <p className="text-xs text-gray-500">Optimal: 5.5-6.5</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                <Wrench className="w-6 h-6 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Nutrient Level</p>
                  <p className="text-xl font-bold text-gray-900">{tower.nutrientLevel}%</p>
                  <p className="text-xs text-gray-500">Refill at &lt;80%</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Schedule</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Last Maintenance</p>
                  <p className="font-medium text-gray-900">{new Date(tower.lastMaintenance).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
                <Calendar className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Next Maintenance</p>
                  <p className="font-medium text-gray-900">{new Date(tower.nextMaintenance).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 pt-4 border-t border-gray-200">
            <button 
              onClick={() => alert(`Scheduling maintenance for ${tower.name}`)}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
            >
              Schedule Maintenance
            </button>
            <button 
              onClick={() => alert(`Viewing history for ${tower.name}`)}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View History
            </button>
            <button 
              onClick={() => alert(`Editing settings for ${tower.name}`)}
              className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Edit Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};