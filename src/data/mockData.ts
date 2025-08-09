import { Tower, Crop, Harvest, MaintenanceTask, Alert, Sale, Expense } from '../types/farm';

export const mockTowers: Tower[] = [
  // Tank 1 - Groups A, B, C
  {
    id: '1',
    name: 'Tower A1',
    location: 'Group A - Position 1',
    tank: 'Tank 1',
    group: 'A',
    status: 'active',
    capacity: 48,
    currentPlants: 45,
    lastMaintenance: '2024-01-15',
    nextMaintenance: '2024-02-15',
    temperature: 22.5,
    humidity: 65,
    phLevel: 6.2,
    nutrientLevel: 85
  },
  {
    id: '2',
    name: 'Tower A2',
    location: 'Group A - Position 2',
    tank: 'Tank 1',
    group: 'A',
    status: 'active',
    capacity: 48,
    currentPlants: 48,
    lastMaintenance: '2024-01-10',
    nextMaintenance: '2024-02-10',
    temperature: 23.1,
    humidity: 68,
    phLevel: 6.0,
    nutrientLevel: 78
  },
  {
    id: '3',
    name: 'Tower B1',
    location: 'Group B - Position 1',
    tank: 'Tank 1',
    group: 'B',
    status: 'maintenance',
    capacity: 48,
    currentPlants: 0,
    lastMaintenance: '2024-01-20',
    nextMaintenance: '2024-01-25',
    temperature: 20.0,
    humidity: 60,
    phLevel: 6.5,
    nutrientLevel: 0
  },
  {
    id: '4',
    name: 'Tower B2',
    location: 'Group B - Position 2',
    tank: 'Tank 1',
    group: 'B',
    status: 'active',
    capacity: 48,
    currentPlants: 42,
    lastMaintenance: '2024-01-12',
    nextMaintenance: '2024-02-12',
    temperature: 22.8,
    humidity: 66,
    phLevel: 6.1,
    nutrientLevel: 82
  },
  {
    id: '5',
    name: 'Tower C1',
    location: 'Group C - Position 1',
    tank: 'Tank 1',
    group: 'C',
    status: 'active',
    capacity: 48,
    currentPlants: 46,
    lastMaintenance: '2024-01-18',
    nextMaintenance: '2024-02-18',
    temperature: 22.3,
    humidity: 67,
    phLevel: 6.3,
    nutrientLevel: 88
  },
  {
    id: '6',
    name: 'Tower C2',
    location: 'Group C - Position 2',
    tank: 'Tank 1',
    group: 'C',
    status: 'active',
    capacity: 48,
    currentPlants: 44,
    lastMaintenance: '2024-01-14',
    nextMaintenance: '2024-02-14',
    temperature: 22.7,
    humidity: 64,
    phLevel: 6.1,
    nutrientLevel: 79
  },
  // Tank 2 - Groups D, E, F
  {
    id: '7',
    name: 'Tower D1',
    location: 'Group D - Position 1',
    tank: 'Tank 2',
    group: 'D',
    status: 'active',
    capacity: 48,
    currentPlants: 47,
    lastMaintenance: '2024-01-16',
    nextMaintenance: '2024-02-16',
    temperature: 23.2,
    humidity: 69,
    phLevel: 6.4,
    nutrientLevel: 91
  },
  {
    id: '8',
    name: 'Tower D2',
    location: 'Group D - Position 2',
    tank: 'Tank 2',
    group: 'D',
    status: 'active',
    capacity: 48,
    currentPlants: 43,
    lastMaintenance: '2024-01-11',
    nextMaintenance: '2024-02-11',
    temperature: 22.9,
    humidity: 66,
    phLevel: 6.2,
    nutrientLevel: 84
  },
  {
    id: '9',
    name: 'Tower E1',
    location: 'Group E - Position 1',
    tank: 'Tank 2',
    group: 'E',
    status: 'active',
    capacity: 48,
    currentPlants: 45,
    lastMaintenance: '2024-01-13',
    nextMaintenance: '2024-02-13',
    temperature: 22.6,
    humidity: 65,
    phLevel: 6.0,
    nutrientLevel: 86
  },
  {
    id: '10',
    name: 'Tower E2',
    location: 'Group E - Position 2',
    tank: 'Tank 2',
    group: 'E',
    status: 'maintenance',
    capacity: 48,
    currentPlants: 0,
    lastMaintenance: '2024-01-22',
    nextMaintenance: '2024-01-27',
    temperature: 20.5,
    humidity: 62,
    phLevel: 6.6,
    nutrientLevel: 0
  },
  {
    id: '11',
    name: 'Tower F1',
    location: 'Group F - Position 1',
    tank: 'Tank 2',
    group: 'F',
    status: 'active',
    capacity: 48,
    currentPlants: 48,
    lastMaintenance: '2024-01-17',
    nextMaintenance: '2024-02-17',
    temperature: 23.0,
    humidity: 68,
    phLevel: 6.3,
    nutrientLevel: 89
  },
  {
    id: '12',
    name: 'Tower F2',
    location: 'Group F - Position 2',
    tank: 'Tank 2',
    group: 'F',
    status: 'active',
    capacity: 48,
    currentPlants: 46,
    lastMaintenance: '2024-01-19',
    nextMaintenance: '2024-02-19',
    temperature: 22.4,
    humidity: 67,
    phLevel: 6.1,
    nutrientLevel: 87
  }
];

export const mockCrops: Crop[] = [
  {
    id: '1',
    name: 'Lettuce',
    variety: 'Butterhead',
    plantedDate: '2024-01-05',
    expectedHarvest: '2024-02-05',
    towerId: '1',
    stage: 'vegetative',
    quantity: 24,
    health: 'excellent',
    notes: 'Growing well, good color'
  },
  {
    id: '2',
    name: 'Basil',
    variety: 'Sweet Basil',
    plantedDate: '2024-01-08',
    expectedHarvest: '2024-02-15',
    towerId: '2',
    stage: 'vegetative',
    quantity: 21,
    health: 'good',
    notes: 'Slight yellowing on lower leaves'
  },
  {
    id: '3',
    name: 'Spinach',
    variety: 'Baby Leaf',
    plantedDate: '2024-01-10',
    expectedHarvest: '2024-02-10',
    towerId: '7',
    stage: 'harvest',
    quantity: 48,
    health: 'excellent',
    notes: 'Ready for harvest'
  },
  {
    id: '4',
    name: 'Kale',
    variety: 'Curly Kale',
    plantedDate: '2024-01-15',
    expectedHarvest: '2024-02-20',
    towerId: '11',
    stage: 'seedling',
    quantity: 42,
    health: 'good',
    notes: 'Recently transplanted'
  },
  {
    id: '5',
    name: 'Arugula',
    variety: 'Wild Rocket',
    plantedDate: '2024-01-12',
    expectedHarvest: '2024-02-12',
    towerId: '5',
    stage: 'vegetative',
    quantity: 36,
    health: 'excellent',
    notes: 'Fast growing, healthy leaves'
  },
  {
    id: '6',
    name: 'Bok Choy',
    variety: 'Shanghai',
    plantedDate: '2024-01-18',
    expectedHarvest: '2024-02-25',
    towerId: '9',
    stage: 'seedling',
    quantity: 30,
    health: 'good',
    notes: 'New planting, establishing well'
  }
];

export const mockHarvests: Harvest[] = [
  {
    id: '1',
    cropId: '1',
    cropName: 'Lettuce - Butterhead',
    towerId: '1',
    harvestDate: '2024-01-20',
    quantity: 24,
    quality: 'premium',
    weight: 2.4,
    revenue: 48.00
  },
  {
    id: '2',
    cropId: '2',
    cropName: 'Basil - Sweet Basil',
    towerId: '2',
    harvestDate: '2024-01-18',
    quantity: 30,
    quality: 'standard',
    weight: 1.8,
    revenue: 36.00
  },
  {
    id: '3',
    cropId: '3',
    cropName: 'Spinach - Baby Leaf',
    towerId: '7',
    harvestDate: '2024-01-22',
    quantity: 48,
    quality: 'premium',
    weight: 3.2,
    revenue: 64.00
  },
  {
    id: '4',
    cropId: '5',
    cropName: 'Arugula - Wild Rocket',
    towerId: '5',
    harvestDate: '2024-01-21',
    quantity: 36,
    quality: 'premium',
    weight: 2.1,
    revenue: 54.00
  }
];

export const mockMaintenanceTasks: MaintenanceTask[] = [
  {
    id: '1',
    towerId: '1',
    towerName: 'Tower A1',
    task: 'Clean nutrient reservoir',
    priority: 'medium',
    dueDate: '2024-01-25',
    status: 'pending',
    assignedTo: 'John Smith',
    estimatedTime: 2
  },
  {
    id: '2',
    towerId: '3',
    towerName: 'Tower B1',
    task: 'Replace LED lights',
    priority: 'high',
    dueDate: '2024-01-24',
    status: 'in-progress',
    assignedTo: 'Sarah Johnson',
    estimatedTime: 4
  },
  {
    id: '3',
    towerId: '10',
    towerName: 'Tower E2',
    task: 'Calibrate pH sensors',
    priority: 'high',
    dueDate: '2024-01-26',
    status: 'pending',
    assignedTo: 'Mike Davis',
    estimatedTime: 3
  },
  {
    id: '4',
    towerId: '7',
    towerName: 'Tower D1',
    task: 'Check water pump',
    priority: 'low',
    dueDate: '2024-01-28',
    status: 'pending',
    assignedTo: 'John Smith',
    estimatedTime: 1
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Tower A2 nutrient level below 80%',
    towerId: '2',
    timestamp: '2024-01-23T10:30:00Z',
    resolved: false
  },
  {
    id: '2',
    type: 'critical',
    message: 'Tower B1 offline for maintenance',
    towerId: '3',
    timestamp: '2024-01-23T08:15:00Z',
    resolved: false
  },
  {
    id: '3',
    type: 'critical',
    message: 'Tower E2 requires immediate attention',
    towerId: '10',
    timestamp: '2024-01-23T09:45:00Z',
    resolved: false
  },
  {
    id: '4',
    type: 'info',
    message: 'Spinach crop ready for harvest in Tower D1',
    towerId: '7',
    timestamp: '2024-01-23T07:00:00Z',
    resolved: true
  },
  {
    id: '5',
    type: 'warning',
    message: 'Tank 2 temperature slightly elevated',
    timestamp: '2024-01-23T11:15:00Z',
    resolved: false
  }
];

export const mockSales: Sale[] = [
  {
    id: '1',
    timestamp: '2024-01-20',
    user_id: '1',
    client: 'Local Grocer',
    crop: 'Lettuce - Butterhead',
    qty_kg: 2.4,
    unit_price: 20.00,
    total_amount: 48.00,
    payment_status: 'paid'
  },
  {
    id: '2',
    timestamp: '2024-01-18',
    user_id: '2',
    client: 'Restaurant A',
    crop: 'Basil - Sweet Basil',
    qty_kg: 1.8,
    unit_price: 20.00,
    total_amount: 36.00,
    payment_status: 'paid'
  },
  {
    id: '3',
    timestamp: '2024-01-22',
    user_id: '1',
    client: 'Local Grocer',
    crop: 'Spinach - Baby Leaf',
    qty_kg: 3.2,
    unit_price: 20.00,
    total_amount: 64.00,
    payment_status: 'unpaid'
  },
    {
    id: '4',
    timestamp: '2024-01-21',
    user_id: '3',
    client: 'Farmers Market',
    crop: 'Arugula - Wild Rocket',
    qty_kg: 2.1,
    unit_price: 25.71,
    total_amount: 54.00,
    payment_status: 'paid'
  }
];

export const mockExpenses: Expense[] = [
  {
    id: '1',
    timestamp: '2024-01-15',
    user_id: '1',
    supplier: 'Hydroponics Inc.',
    category: 'nutrients',
    amount: 150.00,
    currency: 'USD'
  },
  {
    id: '2',
    timestamp: '2024-01-10',
    user_id: '1',
    supplier: 'Seeds & Co.',
    category: 'seeds',
    amount: 75.50,
    currency: 'USD'
  },
  {
    id: '3',
    timestamp: '2024-01-20',
    user_id: '2',
    supplier: 'City Electric',
    category: 'utilities',
    amount: 250.00,
    currency: 'USD'
  }
];