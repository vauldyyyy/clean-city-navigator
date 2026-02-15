import { bins } from '@/lib/mockData';
import BinStatusBadge from '@/components/BinStatusBadge';
import { motion } from 'framer-motion';

const AdminBins = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-foreground">Bin Management</h2>
      <p className="text-sm text-muted-foreground">Monitor and manage all waste bins</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {bins.map((bin, i) => (
        <motion.div
          key={bin.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className="glass-card rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-sm font-bold text-foreground">{bin.id}</span>
            <BinStatusBadge status={bin.status} />
          </div>
          <p className="text-sm font-medium text-foreground mb-1">{bin.areaName}</p>
          <p className="text-xs text-muted-foreground mb-3">
            {bin.lat.toFixed(4)}, {bin.lng.toFixed(4)}
          </p>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Fill Level</span>
              <span className={`font-semibold ${bin.fillLevel > 80 ? 'text-destructive' : bin.fillLevel > 50 ? 'text-warning' : 'text-success'}`}>
                {bin.fillLevel}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${bin.fillLevel > 80 ? 'bg-destructive' : bin.fillLevel > 50 ? 'bg-warning' : 'bg-success'}`}
                style={{ width: `${bin.fillLevel}%` }}
              />
            </div>
          </div>
          {bin.lastCleared && (
            <p className="text-xs text-muted-foreground mt-2">Last cleared: {bin.lastCleared}</p>
          )}
        </motion.div>
      ))}
    </div>
  </div>
);

export default AdminBins;
