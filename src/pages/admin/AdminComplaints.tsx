import { complaints } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { MessageSquare, MapPin, Calendar } from 'lucide-react';

const AdminComplaints = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-foreground">Complaints</h2>
      <p className="text-sm text-muted-foreground">Citizen reports and feedback</p>
    </div>
    <div className="space-y-3">
      {complaints.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
              <MessageSquare size={18} className="text-destructive" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground">{c.citizenName}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${c.status === 'open' ? 'status-pending' : 'status-cleared'}`}>
                  {c.status}
                </span>
              </div>
              <p className="text-sm text-foreground mt-1">{c.message}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin size={12} />{c.area}</span>
                <span className="flex items-center gap-1"><Calendar size={12} />{c.date}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default AdminComplaints;
