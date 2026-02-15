import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Shield, Truck, Users, MapPin, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: MapPin, title: 'Live Tracking', desc: 'Real-time bin & driver tracking on interactive maps' },
  { icon: Truck, title: 'Smart Routes', desc: 'Optimized collection routes for maximum efficiency' },
  { icon: BarChart3, title: 'Analytics', desc: 'Data-driven insights for cleaner cities' },
  { icon: Shield, title: 'Secure Access', desc: 'Role-based panels for admins, drivers & citizens' },
];

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Nav */}
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Trash2 size={16} className="text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground">WasteWise</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/public">
            <Button variant="ghost" size="sm">Public Portal</Button>
          </Link>
          <Link to="/login">
            <Button size="sm">Sign In</Button>
          </Link>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="max-w-6xl mx-auto px-4 py-20 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-dot" />
          Smart City Initiative
        </div>
        <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
          Intelligent Waste
          <br />
          <span className="text-gradient">Management System</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          Real-time monitoring, optimized collection routes, and citizen engagement for a cleaner, smarter city.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/login">
            <Button size="lg" className="gap-2 w-full sm:w-auto">
              Access Dashboard <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/public">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Users size={16} className="mr-2" /> Citizen Portal
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>

    {/* Features */}
    <section className="max-w-6xl mx-auto px-4 pb-20">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="stat-card text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <f.icon size={22} className="text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
      © 2026 WasteWise — Smart City Waste Management Platform
    </footer>
  </div>
);

export default Landing;
