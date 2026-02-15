import { routes, bins, drivers } from '@/lib/mockData';
import BinStatusBadge from '@/components/BinStatusBadge';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const DriverRoute = () => {
  const driver = drivers[0];
  const route = routes.find(r => r.id === driver.assignedRoute);
  const routeBins = route ? bins.filter(b => route.bins.includes(b.id)) : [];

  if (!route) return <p className="text-muted-foreground">No route assigned.</p>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">{route.name}</h2>
        <p className="text-sm text-muted-foreground flex items-center gap-1">{route.from} <ArrowRight size={14} /> {route.to}</p>
      </div>
      <div className="space-y-3">
        {routeBins.map((bin, i) => (
          <motion.div key={bin.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-xl p-4 flex items-center justify-between">
            <div>
              <span className="font-mono text-sm font-bold text-foreground">{bin.id}</span>
              <p className="text-sm text-muted-foreground">{bin.areaName}</p>
            </div>
            <BinStatusBadge status={bin.status} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DriverRoute;
