import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { adminLogin } from '@/utils/gameData';
import { useNavigate } from 'react-router-dom';

export const AdminLoginModal = ({ open, onOpenChange, onLoginSuccess }) => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const success = adminLogin(password);
      
      if (success) {
        toast.success('Access Granted');
        setPassword('');
        setIsLoading(false);
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        onOpenChange(false);
        navigate('/admin');
      } else {
        toast.error('Access Denied! Incorrect password.');
        setPassword('');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-primary/30 text-foreground">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="p-4 bg-primary/20 rounded-full">
              <Shield className="w-12 h-12 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-2xl text-center text-primary horror-subtitle">
            Admin Access
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Enter admin password to continue
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
                autoFocus
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !password}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-button"
          >
            {isLoading ? 'Verifying...' : 'Login'}
          </Button>
        </form>

        <p className="text-xs text-center text-muted-foreground mt-4">
          Authorized personnel only
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default AdminLoginModal;
