import { routes, drivers, bins } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { ArrowRight, User, Trash2 } from 'lucide-react';
import BinStatusBadge from '@/components/BinStatusBadge';

const AdminRoutes = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-foreground">Route Management</h2>
      <p className="text-sm text-muted-foreground">Manage collection routes and bin assignments</p>
    </div>
    <div className="space-y-4">
      {routes.map((route, i) => {
        const driver = drivers.find(d => d.id === route.assignedDriver);
        const routeBins = bins.filter(b => route.bins.includes(b.id));
        return (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg">{route.name}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  {route.from} <ArrowRight size={14} /> {route.to}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                {driver && (
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <User size={14} /> {driver.name}
                  </span>
                )}
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Trash2 size={14} /> {route.bins.length} bins
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                  route.status === 'active' ? 'status-progress' : route.status === 'completed' ? 'status-cleared' : 'status-pending'
                }`}>
                  {route.status}
                </span>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              {routeBins.map(bin => (
                <div key={bin.id} className="flex items-center justify-between bg-muted/30 rounded-lg px-3 py-2 text-sm">
                  <span className="text-foreground font-mono">{bin.id}</span>
                  <BinStatusBadge status={bin.status} />
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export default AdminRoutes;
