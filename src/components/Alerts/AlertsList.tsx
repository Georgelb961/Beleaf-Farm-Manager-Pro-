import React from 'react';
import { Alert } from '../../types/farm';
import { AlertTriangle, Info, X, CheckCircle } from 'lucide-react';

interface AlertsListProps {
  alerts: Alert[];
  onResolveAlert: (alertId: string) => void;
}

export const AlertsList: React.FC<AlertsListProps> = ({ alerts, onResolveAlert }) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info': return <Info className="w-5 h-5 text-blue-500" />;
      default: return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return 'border-red-200 bg-red-50';
      case 'warning': return 'border-yellow-200 bg-yellow-50';
      case 'info': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const activeAlerts = alerts.filter(alert => !alert.resolved);
  const resolvedAlerts = alerts.filter(alert => alert.resolved);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">System Alerts</h2>
        
        {activeAlerts.length > 0 ? (
          <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-gray-900">Active Alerts ({activeAlerts.length})</h3>
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{alert.message}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(alert.timestamp).toLocaleString()}
                        {alert.towerId && ` • Tower ${alert.towerId}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onResolveAlert(alert.id)}
                    className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                    title="Mark as resolved"
                  >
                    <CheckCircle className="w-5 h-5 text-gray-500 hover:text-green-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-green-50 rounded-lg border border-green-200 mb-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-green-900 mb-2">All Clear!</h3>
            <p className="text-green-700">No active alerts at this time.</p>
          </div>
        )}

        {resolvedAlerts.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Recently Resolved ({resolvedAlerts.length})</h3>
            {resolvedAlerts.map((alert) => (
              <div
                key={alert.id}
                className="border border-gray-200 bg-gray-50 rounded-lg p-4 opacity-75"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-700 line-through">{alert.message}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(alert.timestamp).toLocaleString()}
                      {alert.towerId && ` • Tower ${alert.towerId}`}
                      <span className="ml-2 text-green-600">• Resolved</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};