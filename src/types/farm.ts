export interface Tower {
  id: string;
  name: string;
  location: string;
  tank: 'Tank 1' | 'Tank 2';
  group: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  status: 'active' | 'maintenance' | 'inactive';
  capacity: number;
  currentPlants: number;
  lastMaintenance: string;
  nextMaintenance: string;
  temperature: number;
  humidity: number;
  phLevel: number;
  nutrientLevel: number;
}

export interface Crop {
  id: string;
  name: string;
  variety: string;
  plantedDate: string;
  expectedHarvest: string;
  towerId: string;
  stage: 'seedling' | 'vegetative' | 'flowering' | 'harvest';
  quantity: number;
  health: 'excellent' | 'good' | 'fair' | 'poor';
  notes: string;
}

export interface Harvest {
  id: string;
  cropId: string;
  cropName: string;
  towerId: string;
  harvestDate: string;
  quantity: number;
  quality: 'premium' | 'standard' | 'seconds';
  weight: number;
  revenue: number;
}

export interface MaintenanceTask {
  id: string;
  towerId: string;
  towerName: string;
  task: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo: string;
  estimatedTime: number;
}

export interface EnvironmentalReading {
  id: string;
  towerId: string;
  timestamp: string;
  temperature: number;
  humidity: number;
  phLevel: number;
  nutrientLevel: number;
  lightIntensity: number;
  waterLevel: number;
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  towerId?: string;
  timestamp: string;
  resolved: boolean;
}