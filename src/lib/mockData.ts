export interface Driver {
  id: string;
  name: string;
  phone: string;
  status: 'online' | 'offline' | 'on-route';
  assignedRoute: string | null;
  avatar: string;
}

export interface Bin {
  id: string;
  areaName: string;
  lat: number;
  lng: number;
  fillLevel: number;
  status: 'pending' | 'in-progress' | 'cleared' | 'missed';
  routeId: string;
  lastCleared?: string;
}

export interface WasteRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  bins: string[];
  assignedDriver: string | null;
  status: 'active' | 'completed' | 'pending';
}

export interface Complaint {
  id: string;
  citizenName: string;
  area: string;
  message: string;
  date: string;
  status: 'open' | 'resolved';
}

export interface ActivityItem {
  id: string;
  message: string;
  time: string;
  type: 'cleared' | 'route' | 'complaint' | 'alert';
}

export const drivers: Driver[] = [
  { id: 'd1', name: 'Rajesh Kumar', phone: '+91 9876543210', status: 'on-route', assignedRoute: 'r1', avatar: 'RK' },
  { id: 'd2', name: 'Suresh Naik', phone: '+91 9876543211', status: 'online', assignedRoute: 'r2', avatar: 'SN' },
  { id: 'd3', name: 'Amit Patel', phone: '+91 9876543212', status: 'offline', assignedRoute: null, avatar: 'AP' },
  { id: 'd4', name: 'Vikram Singh', phone: '+91 9876543213', status: 'on-route', assignedRoute: 'r3', avatar: 'VS' },
  { id: 'd5', name: 'Prashant Desai', phone: '+91 9876543214', status: 'online', assignedRoute: null, avatar: 'PD' },
];

export const bins: Bin[] = [
  { id: 'B001', areaName: 'Margao Market', lat: 15.2832, lng: 73.9862, fillLevel: 85, status: 'pending', routeId: 'r1' },
  { id: 'B002', areaName: 'Panjim Church Square', lat: 15.4989, lng: 73.8278, fillLevel: 40, status: 'cleared', routeId: 'r1', lastCleared: '2026-02-15 08:30' },
  { id: 'B003', areaName: 'Vasco Bus Stand', lat: 15.3982, lng: 73.8113, fillLevel: 70, status: 'in-progress', routeId: 'r2' },
  { id: 'B004', areaName: 'Mapusa Friday Market', lat: 15.5937, lng: 73.8101, fillLevel: 95, status: 'pending', routeId: 'r2' },
  { id: 'B005', areaName: 'Calangute Beach Road', lat: 15.5439, lng: 73.7553, fillLevel: 60, status: 'cleared', routeId: 'r3', lastCleared: '2026-02-15 07:15' },
  { id: 'B006', areaName: 'Dona Paula Jetty', lat: 15.4603, lng: 73.8046, fillLevel: 30, status: 'cleared', routeId: 'r1', lastCleared: '2026-02-15 09:00' },
  { id: 'B007', areaName: 'Old Goa Heritage', lat: 15.5009, lng: 73.9116, fillLevel: 50, status: 'pending', routeId: 'r3' },
  { id: 'B008', areaName: 'Porvorim Junction', lat: 15.5294, lng: 73.8462, fillLevel: 75, status: 'missed', routeId: 'r2' },
];

export const routes: WasteRoute[] = [
  { id: 'r1', name: 'South Goa Express', from: 'Margao', to: 'Panjim', bins: ['B001', 'B002', 'B006'], assignedDriver: 'd1', status: 'active' },
  { id: 'r2', name: 'North Corridor', from: 'Vasco', to: 'Mapusa', bins: ['B003', 'B004', 'B008'], assignedDriver: 'd2', status: 'pending' },
  { id: 'r3', name: 'Coastal Route', from: 'Calangute', to: 'Old Goa', bins: ['B005', 'B007'], assignedDriver: 'd4', status: 'active' },
];

export const complaints: Complaint[] = [
  { id: 'c1', citizenName: 'Maria Fernandes', area: 'Margao Market', message: 'Bin overflowing near the main entrance for 2 days', date: '2026-02-15', status: 'open' },
  { id: 'c2', citizenName: 'John D\'Souza', area: 'Calangute Beach', message: 'Waste scattered around bin area', date: '2026-02-14', status: 'resolved' },
  { id: 'c3', citizenName: 'Priya Sharma', area: 'Porvorim', message: 'Missed collection for 3 consecutive days', date: '2026-02-15', status: 'open' },
];

export const activityFeed: ActivityItem[] = [
  { id: 'a1', message: 'Rajesh Kumar cleared bin B002 at Panjim Church Square', time: '2 min ago', type: 'cleared' },
  { id: 'a2', message: 'New complaint from Margao Market area', time: '5 min ago', type: 'complaint' },
  { id: 'a3', message: 'Vikram Singh started Coastal Route', time: '15 min ago', type: 'route' },
  { id: 'a4', message: 'Bin B004 at Mapusa reached 95% fill level', time: '20 min ago', type: 'alert' },
  { id: 'a5', message: 'Suresh Naik completed North Corridor route', time: '1 hr ago', type: 'route' },
  { id: 'a6', message: 'Bin B008 at Porvorim missed collection', time: '2 hrs ago', type: 'alert' },
];

export const collectionSchedule = [
  { area: 'Margao', days: 'Mon, Wed, Fri', time: '6:00 AM - 10:00 AM' },
  { area: 'Panjim', days: 'Mon, Wed, Fri', time: '7:00 AM - 11:00 AM' },
  { area: 'Vasco', days: 'Tue, Thu, Sat', time: '6:30 AM - 10:30 AM' },
  { area: 'Mapusa', days: 'Tue, Thu, Sat', time: '7:00 AM - 11:00 AM' },
  { area: 'Calangute', days: 'Daily', time: '5:30 AM - 9:30 AM' },
  { area: 'Old Goa', days: 'Mon, Wed, Fri', time: '8:00 AM - 12:00 PM' },
];
