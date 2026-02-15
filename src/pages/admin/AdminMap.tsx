import MapView from '@/components/MapView';

const AdminMap = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-foreground">Live Monitoring Map</h2>
      <p className="text-sm text-muted-foreground">Real-time view of all bins, routes, and driver locations</p>
    </div>
    <div className="glass-card rounded-xl p-4">
      <MapView height="calc(100vh - 220px)" />
    </div>
  </div>
);

export default AdminMap;
