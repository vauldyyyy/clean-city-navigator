import { Truck, Route, Trash2, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import StatCard from '@/components/StatCard';
import BinStatusBadge from '@/components/BinStatusBadge';
import MapView from '@/components/MapView';
import { drivers, bins, routes, activityFeed } from '@/lib/mockData';
import { motion } from 'framer-motion';

const typeIcons: Record<string, string> = {
  cleared: '✅',
  route: '🚛',
  complaint: '📩',
  alert: '⚠️',
};

const AdminDashboard = () => {
  const clearedToday = bins.filter(b => b.status === 'cleared').length;
  const pending = bins.filter(b => b.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Overview of waste management operations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Drivers" value={drivers.length} icon={Truck} color="primary" delay={0} />
        <StatCard title="Total Routes" value={routes.length} icon={Route} color="success" delay={0.05} />
        <StatCard title="Total Bins" value={bins.length} icon={Trash2} color="warning" delay={0.1} />
        <StatCard title="Cleared Today" value={clearedToday} icon={CheckCircle2} color="success" delay={0.15} trend="+12% from yesterday" />
        <StatCard title="Pending" value={pending} icon={AlertTriangle} color="destructive" delay={0.2} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Map */}
        <div className="lg:col-span-2 glass-card rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
            Live Map
          </h3>
          <MapView height="340px" />
        </div>

        {/* Activity feed */}
        <div className="glass-card rounded-xl p-4">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock size={16} className="text-muted-foreground" />
            Activity Feed
          </h3>
          <div className="space-y-3 max-h-[340px] overflow-y-auto">
            {activityFeed.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 text-sm"
              >
                <span className="text-base">{typeIcons[a.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground leading-snug">{a.message}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent bins table */}
      <div className="glass-card rounded-xl p-4">
        <h3 className="font-semibold text-foreground mb-3">Bin Status Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground border-b border-border">
                <th className="text-left py-2 px-3 font-medium">Bin ID</th>
                <th className="text-left py-2 px-3 font-medium">Area</th>
                <th className="text-left py-2 px-3 font-medium">Fill Level</th>
                <th className="text-left py-2 px-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {bins.map(bin => (
                <tr key={bin.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono text-foreground">{bin.id}</td>
                  <td className="py-2.5 px-3 text-foreground">{bin.areaName}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bin.fillLevel > 80 ? 'bg-destructive' : bin.fillLevel > 50 ? 'bg-warning' : 'bg-success'}`}
                          style={{ width: `${bin.fillLevel}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground text-xs">{bin.fillLevel}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3"><BinStatusBadge status={bin.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
