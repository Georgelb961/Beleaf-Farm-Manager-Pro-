import { Tower, Crop, Harvest, MaintenanceTask } from '../types/farm';

// CSV Templates
export const towerCsvTemplate = `id,name,location,tank,group,status,capacity,currentPlants,lastMaintenance,nextMaintenance,temperature,humidity,phLevel,nutrientLevel
1,Tower A1,Group A - Position 1,Tank 1,A,active,48,45,2024-01-15,2024-02-15,22.5,65,6.2,85
2,Tower A2,Group A - Position 2,Tank 1,A,active,48,48,2024-01-10,2024-02-10,23.1,68,6.0,78`;

export const cropCsvTemplate = `id,name,variety,plantedDate,expectedHarvest,towerId,stage,quantity,health,notes
1,Lettuce,Butterhead,2024-01-05,2024-02-05,1,vegetative,24,excellent,Growing well good color
2,Basil,Sweet Basil,2024-01-08,2024-02-15,2,vegetative,21,good,Slight yellowing on lower leaves`;

export const harvestCsvTemplate = `id,cropId,cropName,towerId,harvestDate,quantity,quality,weight,revenue
1,1,Lettuce - Butterhead,1,2024-01-20,24,premium,2.4,48.00
2,2,Basil - Sweet Basil,2,2024-01-18,30,standard,1.8,36.00`;

export const maintenanceCsvTemplate = `id,towerId,towerName,task,priority,dueDate,status,assignedTo,estimatedTime
1,1,Tower A1,Clean nutrient reservoir,medium,2024-01-25,pending,John Smith,2
2,3,Tower B1,Replace LED lights,high,2024-01-24,in-progress,Sarah Johnson,4`;

// Export functions
export const exportTowersToCSV = (towers: Tower[]): string => {
  const headers = 'id,name,location,tank,group,status,capacity,currentPlants,lastMaintenance,nextMaintenance,temperature,humidity,phLevel,nutrientLevel\n';
  const rows = towers.map(tower => 
    `${tower.id},"${tower.name}","${tower.location}","${tower.tank}",${tower.group},${tower.status},${tower.capacity},${tower.currentPlants},${tower.lastMaintenance},${tower.nextMaintenance},${tower.temperature},${tower.humidity},${tower.phLevel},${tower.nutrientLevel}`
  ).join('\n');
  return headers + rows;
};

export const exportCropsToCSV = (crops: Crop[]): string => {
  const headers = 'id,name,variety,plantedDate,expectedHarvest,towerId,stage,quantity,health,notes\n';
  const rows = crops.map(crop => 
    `${crop.id},"${crop.name}","${crop.variety}",${crop.plantedDate},${crop.expectedHarvest},${crop.towerId},${crop.stage},${crop.quantity},${crop.health},"${crop.notes}"`
  ).join('\n');
  return headers + rows;
};

export const exportHarvestsToCSV = (harvests: Harvest[]): string => {
  const headers = 'id,cropId,cropName,towerId,harvestDate,quantity,quality,weight,revenue\n';
  const rows = harvests.map(harvest => 
    `${harvest.id},${harvest.cropId},"${harvest.cropName}",${harvest.towerId},${harvest.harvestDate},${harvest.quantity},${harvest.quality},${harvest.weight},${harvest.revenue}`
  ).join('\n');
  return headers + rows;
};

export const exportMaintenanceToCSV = (tasks: MaintenanceTask[]): string => {
  const headers = 'id,towerId,towerName,task,priority,dueDate,status,assignedTo,estimatedTime\n';
  const rows = tasks.map(task => 
    `${task.id},${task.towerId},"${task.towerName}","${task.task}",${task.priority},${task.dueDate},${task.status},"${task.assignedTo}",${task.estimatedTime}`
  ).join('\n');
  return headers + rows;
};

// Import functions
export const parseTowersFromCSV = (csvContent: string): Tower[] => {
  const lines = csvContent.trim().split('\n');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const headers = lines[0].split(',');
  
  return lines.slice(1).map((line, index) => {
    const values = parseCSVLine(line);
    return {
      id: values[0] || (index + 1).toString(),
      name: values[1] || '',
      location: values[2] || '',
      tank: (values[3] as 'Tank 1' | 'Tank 2') || 'Tank 1',
      group: (values[4] as 'A' | 'B' | 'C' | 'D' | 'E' | 'F') || 'A',
      status: (values[5] as 'active' | 'maintenance' | 'inactive') || 'active',
      capacity: parseInt(values[6]) || 48,
      currentPlants: parseInt(values[7]) || 0,
      lastMaintenance: values[8] || new Date().toISOString().split('T')[0],
      nextMaintenance: values[9] || new Date().toISOString().split('T')[0],
      temperature: parseFloat(values[10]) || 22,
      humidity: parseFloat(values[11]) || 65,
      phLevel: parseFloat(values[12]) || 6.0,
      nutrientLevel: parseFloat(values[13]) || 80
    };
  });
};

export const parseCropsFromCSV = (csvContent: string): Crop[] => {
  const lines = csvContent.trim().split('\n');
  
  return lines.slice(1).map((line, index) => {
    const values = parseCSVLine(line);
    return {
      id: values[0] || (index + 1).toString(),
      name: values[1] || '',
      variety: values[2] || '',
      plantedDate: values[3] || new Date().toISOString().split('T')[0],
      expectedHarvest: values[4] || new Date().toISOString().split('T')[0],
      towerId: values[5] || '1',
      stage: (values[6] as 'seedling' | 'vegetative' | 'flowering' | 'harvest') || 'seedling',
      quantity: parseInt(values[7]) || 0,
      health: (values[8] as 'excellent' | 'good' | 'fair' | 'poor') || 'good',
      notes: values[9] || ''
    };
  });
};

export const parseHarvestsFromCSV = (csvContent: string): Harvest[] => {
  const lines = csvContent.trim().split('\n');
  
  return lines.slice(1).map((line, index) => {
    const values = parseCSVLine(line);
    return {
      id: values[0] || (index + 1).toString(),
      cropId: values[1] || '',
      cropName: values[2] || '',
      towerId: values[3] || '1',
      harvestDate: values[4] || new Date().toISOString().split('T')[0],
      quantity: parseInt(values[5]) || 0,
      quality: (values[6] as 'premium' | 'standard' | 'seconds') || 'standard',
      weight: parseFloat(values[7]) || 0,
      revenue: parseFloat(values[8]) || 0
    };
  });
};

export const parseMaintenanceFromCSV = (csvContent: string): MaintenanceTask[] => {
  const lines = csvContent.trim().split('\n');
  
  return lines.slice(1).map((line, index) => {
    const values = parseCSVLine(line);
    return {
      id: values[0] || (index + 1).toString(),
      towerId: values[1] || '1',
      towerName: values[2] || '',
      task: values[3] || '',
      priority: (values[4] as 'high' | 'medium' | 'low') || 'medium',
      dueDate: values[5] || new Date().toISOString().split('T')[0],
      status: (values[6] as 'pending' | 'in-progress' | 'completed') || 'pending',
      assignedTo: values[7] || '',
      estimatedTime: parseInt(values[8]) || 1
    };
  });
};

// Helper function to parse CSV line with quoted values
const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};

// Download CSV file
export const downloadCSV = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};