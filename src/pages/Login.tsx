import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/authContext';
import { Trash2, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

const Login = () => {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'driver'>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const name = selectedRole === 'admin' ? 'Admin User' : 'Rajesh Kumar';
    login(selectedRole, name);
    navigate(selectedRole === 'admin' ? '/admin' : '/driver');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <Trash2 size={22} className="text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">WasteWise</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to your dashboard</p>
        </div>

        <div className="glass-card rounded-2xl p-6">
          {/* Role selector */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {[
              { role: 'admin' as const, icon: Shield, label: 'Admin' },
              { role: 'driver' as const, icon: Truck, label: 'Driver' },
            ].map(r => (
              <button
                key={r.role}
                onClick={() => setSelectedRole(r.role)}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedRole === r.role
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                <r.icon size={16} />
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <Input
                type="email"
                placeholder={selectedRole === 'admin' ? 'admin@wastewise.gov' : 'driver@wastewise.gov'}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Sign In as {selectedRole === 'admin' ? 'Admin' : 'Driver'}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Demo mode — click Sign In with any credentials
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
