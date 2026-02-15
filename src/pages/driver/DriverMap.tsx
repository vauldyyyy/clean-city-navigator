import MapView from '@/components/MapView';
import { routes, drivers } from '@/lib/mockData';

const DriverMap = () => {
  const driver = drivers[0];
  const route = routes.find(r => r.id === driver.assignedRoute);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Route Map</h2>
        <p className="text-sm text-muted-foreground">{route?.name ?? 'No route'}</p>
      </div>
      <div className="glass-card rounded-xl p-4">
        <MapView height="calc(100vh - 220px)" showOnly={route?.bins} />
      </div>
    </div>
  );
};

export default DriverMap;
