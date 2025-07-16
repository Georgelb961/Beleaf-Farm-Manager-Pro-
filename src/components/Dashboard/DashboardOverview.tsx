import React from 'react';
import { StatsCard } from './StatsCard';
import { Building2, Sprout, HardDrive as Harvest, AlertTriangle, TrendingUp, Droplets } from 'lucide-react';
import { Tower, Crop, Alert } from '../../types/farm';

interface DashboardOverviewProps {
  towers: Tower[];
  crops: Crop[];
  alerts: Alert[];
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ towers, crops, alerts }) => {
  const activeTowers = towers.filter(t => t.status === 'active').length;
  const totalPlants = towers.reduce((sum, tower) => sum + tower.currentPlants, 0);
  const harvestReady = crops.filter(c => c.stage === 'harvest').length;
  const criticalAlerts = alerts.filter(a => a.type === 'critical' && !a.resolved).length;
  const avgTemperature = towers.reduce((sum, tower) => sum + tower.temperature, 0) / towers.length;
  const avgHumidity = towers.reduce((sum, tower) => sum + tower.humidity, 0) / towers.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Farm Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          <StatsCard
            title="Active Towers"
            value={activeTowers}
            change="+2 this month"
            changeType="positive"
            icon={Building2}
            color="green"
          />
          
          <StatsCard
            title="Total Plants"
            value={totalPlants}
            change="+15% vs last month"
            changeType="positive"
            icon={Sprout}
            color="blue"
          />
          
          <StatsCard
            title="Ready to Harvest"
            value={harvestReady}
            change="3 crops pending"
            changeType="neutral"
            icon={Harvest}
            color="yellow"
          />
          
          <StatsCard
            title="Critical Alerts"
            value={criticalAlerts}
            change={criticalAlerts > 0 ? "Needs attention" : "All clear"}
            changeType={criticalAlerts > 0 ? "negative" : "positive"}
            icon={AlertTriangle}
            color="red"
          />
          
          <StatsCard
            title="Avg Temperature"
            value={`${avgTemperature.toFixed(1)}°C`}
            change="Optimal range"
            changeType="positive"
            icon={TrendingUp}
            color="purple"
          />
          
          <StatsCard
            title="Avg Humidity"
            value={`${avgHumidity.toFixed(0)}%`}
            change="Within target"
            changeType="positive"
            icon={Droplets}
            color="blue"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tower Status</h3>
          <div className="space-y-4">
            {towers.map((tower) => (
              <div key={tower.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    tower.status === 'active' ? 'bg-green-500' :
                    tower.status === 'maintenance' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{tower.name}</p>
                    <p className="text-sm text-gray-500">{tower.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {tower.currentPlants}/{tower.capacity}
                  </p>
                  <p className="text-xs text-gray-500">plants</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <p className="text-sm font-medium text-gray-900">Spinach harvest completed</p>
                <p className="text-xs text-gray-500">Tower Beta • 2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
              <div>
                <p className="text-sm font-medium text-gray-900">New lettuce crop planted</p>
                <p className="text-xs text-gray-500">Tower Alpha • 4 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2" />
              <div>
                <p className="text-sm font-medium text-gray-900">Maintenance scheduled</p>
                <p className="text-xs text-gray-500">Tower Gamma • 6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};