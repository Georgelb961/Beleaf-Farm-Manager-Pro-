import React from 'react';
import { Bell, Settings, User, Leaf } from 'lucide-react';

interface HeaderProps {
  onNotificationClick: () => void;
  alertCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onNotificationClick, alertCount }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Leaf className="w-8 h-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Beleaf Farm Management Pro</h1>
                <p className="text-sm text-gray-500">Indoor Vertical Tower Farm</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onNotificationClick}
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {alertCount}
                </span>
              )}
            </button>
            
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Farm Manager</p>
                <p className="text-gray-500">Online</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};