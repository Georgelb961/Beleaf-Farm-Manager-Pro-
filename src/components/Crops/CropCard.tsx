import React from 'react';
import { Crop } from '../../types/farm';
import { Calendar, MapPin, Heart, FileText } from 'lucide-react';

interface CropCardProps {
  crop: Crop;
}

export const CropCard: React.FC<CropCardProps> = ({ crop }) => {
  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'seedling': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'vegetative': return 'bg-green-100 text-green-800 border-green-200';
      case 'flowering': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'harvest': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const daysToHarvest = Math.ceil(
    (new Date(crop.expectedHarvest).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{crop.name}</h3>
          <p className="text-sm text-gray-500">{crop.variety}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStageColor(crop.stage)}`}>
          {crop.stage}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Tower {crop.towerId}</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{crop.quantity} plants</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Planted</span>
          </div>
          <span className="text-sm text-gray-900">{new Date(crop.plantedDate).toLocaleDateString()}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Harvest</span>
          </div>
          <span className="text-sm text-gray-900">
            {daysToHarvest > 0 ? `${daysToHarvest} days` : 'Ready now'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className={`w-4 h-4 ${getHealthColor(crop.health)}`} />
            <span className="text-sm text-gray-600">Health</span>
          </div>
          <span className={`text-sm font-medium ${getHealthColor(crop.health)}`}>
            {crop.health}
          </span>
        </div>

        {crop.notes && (
          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-start space-x-2">
              <FileText className="w-4 h-4 text-gray-400 mt-0.5" />
              <p className="text-sm text-gray-600">{crop.notes}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex space-x-2">
          <button 
            onClick={() => alert(`Updating ${crop.name} - ${crop.variety}`)}
            className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            Update
          </button>
          <button 
            onClick={() => alert(`Viewing details for ${crop.name} - ${crop.variety}`)}
            className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};