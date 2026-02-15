import { drivers, routes } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';

const statusColor: Record<string, string> = {
  online: 'bg-success',
  offline: 'bg-muted-foreground',
  'on-route': 'bg-warning',
};

const AdminDrivers = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-foreground">Driver Management</h2>
      <p className="text-sm text-muted-foreground">Manage and monitor all drivers</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {drivers.map((d, i) => {
        const route = routes.find(r => r.id === d.assignedRoute);
        return (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                {d.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground truncate">{d.name}</h3>
                  <span className={`w-2 h-2 rounded-full shrink-0 ${statusColor[d.status]}`} />
                </div>
                <p className="text-xs text-muted-foreground capitalize">{d.status.replace('-', ' ')}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={14} /> {d.phone}
              </div>
              {route && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin size={14} /> {route.name}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export default AdminDrivers;
