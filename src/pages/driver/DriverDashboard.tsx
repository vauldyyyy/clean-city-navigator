import { useState } from 'react';
import { routes, bins, drivers } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { Play, Pause, CheckCircle2, Trash2, MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BinStatusBadge from '@/components/BinStatusBadge';
import MapView from '@/components/MapView';
import type { Bin } from '@/lib/mockData';

const DriverDashboard = () => {
  const driver = drivers[0]; // current driver
  const route = routes.find(r => r.id === driver.assignedRoute);
  const routeBins = route ? bins.filter(b => route.bins.includes(b.id)) : [];
  const [binStatuses, setBinStatuses] = useState<Record<string, Bin['status']>>(
    Object.fromEntries(routeBins.map(b => [b.id, b.status]))
  );
  const [routeStatus, setRouteStatus] = useState<'idle' | 'active' | 'paused'>('idle');

  const clearBin = (id: string) => {
    setBinStatuses(prev => ({ ...prev, [id]: 'cleared' }));
  };

  const clearedCount = Object.values(binStatuses).filter(s => s === 'cleared').length;
  const progress = routeBins.length > 0 ? Math.round((clearedCount / routeBins.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Route</h2>
          <p className="text-sm text-muted-foreground">{route?.name ?? 'No route assigned'}</p>
        </div>
        <div className="flex gap-2">
          {routeStatus === 'idle' && (
            <Button onClick={() => setRouteStatus('active')} className="gap-2">
              <Play size={16} /> Start Route
            </Button>
          )}
          {routeStatus === 'active' && (
            <>
              <Button variant="outline" onClick={() => setRouteStatus('paused')} className="gap-2">
                <Pause size={16} /> Pause
              </Button>
              <Button onClick={() => setRouteStatus('idle')} variant="default" className="gap-2">
                <CheckCircle2 size={16} /> Complete
              </Button>
            </>
          )}
          {routeStatus === 'paused' && (
            <Button onClick={() => setRouteStatus('active')} className="gap-2">
              <Play size={16} /> Resume
            </Button>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Route Progress</span>
          <span className="text-sm font-bold text-primary">{progress}%</span>
        </div>
        <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {clearedCount} of {routeBins.length} bins cleared
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Bin list */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Trash2 size={16} className="text-muted-foreground" />
            Assigned Bins
          </h3>
          {routeBins.map((bin, i) => {
            const currentStatus = binStatuses[bin.id] || bin.status;
            return (
              <motion.div
                key={bin.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-foreground">{bin.id}</span>
                    <BinStatusBadge status={currentStatus} />
                  </div>
                  {currentStatus !== 'cleared' && (
                    <Button size="sm" variant="outline" onClick={() => clearBin(bin.id)} className="gap-1 text-xs">
                      <CheckCircle2 size={14} /> Clear
                    </Button>
                  )}
                </div>
                <p className="text-sm text-foreground flex items-center gap-1">
                  <MapPin size={14} className="text-muted-foreground" /> {bin.areaName}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Map */}
        <div className="glass-card rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Navigation size={16} className="text-muted-foreground" />
            Route Map
          </h3>
          <MapView height="400px" showOnly={route?.bins} />
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
