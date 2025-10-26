import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Shield, Skull, Upload } from 'lucide-react';
import AdminLoginModal from '@/components/AdminLoginModal';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [images, setImages] = useState([null, null, null, null]);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const newImages = [...images];
      newImages[index] = file;
      setImages(newImages);
    }
  };

  const handleVerifySubmit = () => {
    const allImagesUploaded = images.every(img => img !== null);
    
    if (!allImagesUploaded) {
      toast.error('Please select all 4 images!');
      return;
    }

    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Verified Successfully ✅');
      setShowVerifyModal(false);
      setTimeout(() => {
        navigate('/mode-selection');
      }, 500);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Admin Login Button - Top Right */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-6 right-6 z-10"
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowAdminModal(true)}
          className="border-primary/50 bg-card/50 backdrop-blur-sm hover:bg-card hover:border-primary text-foreground glow-button group"
        >
          <Shield className="w-4 h-4 mr-2 text-primary group-hover:animate-pulse" />
          Admin
        </Button>
      </motion.div>

      {/* Main Content */}
      <div className="text-center space-y-8 max-w-4xl">
        {/* Title with Horror Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="horror-title text-6xl sm:text-7xl md:text-8xl font-bold mb-4">
            T or D Horror
          </h1>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Skull className="w-6 h-6 text-primary animate-pulse" />
            <Skull className="w-8 h-8 text-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
            <Skull className="w-6 h-6 text-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
        </motion.div>

        {/* Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-6 shadow-lg"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <p className="text-xl sm:text-2xl text-foreground font-semibold">
            Anime Cosplay Must Needed
          </p>
        </motion.div>

        {/* Verify Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            size="lg"
            onClick={() => setShowVerifyModal(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-12 py-8 rounded-lg glow-button flicker-hover text-2xl font-bold"
          >
            <Upload className="w-6 h-6 mr-3" />
            Verify
          </Button>
        </motion.div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground text-sm mt-12"
        >
          Ready to play? Click Verify to continue...
        </motion.p>
      </div>

      {/* Verification Modal */}
      <Dialog open={showVerifyModal} onOpenChange={setShowVerifyModal}>
        <DialogContent className="bg-card border-primary/30 text-foreground max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-primary horror-subtitle">Upload 4 Images</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Please select 4 images to verify your identity
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`image-${index}`} className="text-foreground">Image {index + 1}</Label>
                <Input
                  id={`image-${index}`}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(index, e)}
                  className="bg-input border-border text-foreground cursor-pointer"
                />
                {images[index] && (
                  <p className="text-xs text-primary">✓ {images[index].name}</p>
                )}
              </div>
            ))}
          </div>

          <Button
            onClick={handleVerifySubmit}
            disabled={isLoading}
            className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground glow-button"
          >
            {isLoading ? 'Verifying...' : 'Submit'}
          </Button>
        </DialogContent>
      </Dialog>

      {/* Admin Login Modal */}
      <AdminLoginModal 
        open={showAdminModal} 
        onOpenChange={setShowAdminModal}
      />
    </div>
  );
};

export default LandingPage;
