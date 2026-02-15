import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Clock, MapPin, Send, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { bins, collectionSchedule } from '@/lib/mockData';
import BinStatusBadge from '@/components/BinStatusBadge';
import MapView from '@/components/MapView';
import { toast } from 'sonner';

const PublicPortal = () => {
  const [searchArea, setSearchArea] = useState('');
  const [complaintName, setComplaintName] = useState('');
  const [complaintArea, setComplaintArea] = useState('');
  const [complaintMsg, setComplaintMsg] = useState('');

  const filteredBins = searchArea
    ? bins.filter(b => b.areaName.toLowerCase().includes(searchArea.toLowerCase()))
    : bins;

  const handleComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Complaint submitted successfully! We will look into it.');
    setComplaintName('');
    setComplaintArea('');
    setComplaintMsg('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Trash2 size={16} className="text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">WasteWise</span>
            <span className="text-xs text-muted-foreground ml-1">Citizen Portal</span>
          </div>
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-1"><ArrowLeft size={14} /> Home</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Citizen Portal</h1>
          <p className="text-muted-foreground">Check bin status, view schedules, and report issues</p>
        </motion.div>

        {/* Bin status search */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <MapPin size={18} className="text-primary" /> Area Bin Status
          </h2>
          <div className="relative mb-4">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by area name..."
              value={searchArea}
              onChange={e => setSearchArea(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredBins.map(bin => (
              <div key={bin.id} className="glass-card rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-sm font-bold text-foreground">{bin.id}</span>
                  <BinStatusBadge status={bin.status} />
                </div>
                <p className="text-sm text-foreground">{bin.areaName}</p>
                <div className="mt-2 w-full h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bin.fillLevel > 80 ? 'bg-destructive' : bin.fillLevel > 50 ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${bin.fillLevel}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Fill: {bin.fillLevel}%</p>
              </div>
            ))}
          </div>
        </section>

        {/* Map */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">Bin Locations</h2>
          <MapView height="350px" />
        </section>

        {/* Schedule */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock size={18} className="text-primary" /> Collection Schedule
          </h2>
          <div className="glass-card rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Area</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Days</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Time</th>
                </tr>
              </thead>
              <tbody>
                {collectionSchedule.map(s => (
                  <tr key={s.area} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium text-foreground">{s.area}</td>
                    <td className="py-3 px-4 text-muted-foreground">{s.days}</td>
                    <td className="py-3 px-4 text-muted-foreground">{s.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Complaint form */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Send size={18} className="text-primary" /> Report an Issue
          </h2>
          <form onSubmit={handleComplaint} className="glass-card rounded-xl p-6 space-y-4 max-w-lg">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Your Name</label>
              <Input value={complaintName} onChange={e => setComplaintName(e.target.value)} placeholder="Enter your name" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Area</label>
              <Input value={complaintArea} onChange={e => setComplaintArea(e.target.value)} placeholder="e.g. Margao Market" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Describe the Issue</label>
              <Textarea value={complaintMsg} onChange={e => setComplaintMsg(e.target.value)} placeholder="What issue are you reporting?" rows={4} required />
            </div>
            <Button type="submit" className="gap-2">
              <Send size={14} /> Submit Report
            </Button>
          </form>
        </section>
      </div>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground mt-10">
        © 2026 WasteWise — Smart City Waste Management Platform
      </footer>
    </div>
  );
};

export default PublicPortal;
