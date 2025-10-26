import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { getSection } from '@/utils/gameData';
import FlipCard from '@/components/FlipCard';

export const FourBoysGame = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('truth');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const items = getSection('boys', activeTab);
  const currentItem = items.length > 0 ? items[currentIndex] : 'No prompts available - ask admin to add some!';

  const handleFlip = () => {
    if (items.length === 0) return;
    
    setIsFlipped(true);
    
    // Auto advance to next after showing
    setTimeout(() => {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }, 400);
    }, 3000);
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Back Button */}
      <div className="absolute top-6 left-6">
        <Button
          variant="outline"
          onClick={() => navigate('/mode-selection')}
          className="border-primary/50 hover:bg-card hover:border-primary text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="horror-title text-4xl sm:text-5xl md:text-6xl font-bold mb-2">
          4 Boys Mode
        </h1>
      </motion.div>

      {/* Truth/Dare Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="bg-card border border-primary/30">
            <TabsTrigger 
              value="truth" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-8"
            >
              Truth
            </TabsTrigger>
            <TabsTrigger 
              value="dare"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-8"
            >
              Dare
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {/* Flip Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-lg mb-8"
      >
        <FlipCard
          isFlipped={isFlipped}
          frontContent={
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-6xl mb-4"
                >
                  💀
                </motion.div>
                <p className="text-2xl horror-subtitle text-primary">?</p>
              </div>
            </div>
          }
          backContent={
            <div className="flex items-center justify-center h-full p-6">
              <p className="text-lg sm:text-xl text-center text-foreground leading-relaxed">
                {currentItem}
              </p>
            </div>
          }
        />
      </motion.div>

      {/* Flip Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          size="lg"
          onClick={handleFlip}
          disabled={isFlipped || items.length === 0}
          className="bg-primary hover:bg-primary/90 text-primary-foreground glow-button px-12 py-6 text-xl"
        >
          <RotateCw className="w-5 h-5 mr-2" />
          Flip Card
        </Button>
      </motion.div>

      {items.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-muted-foreground text-sm mt-8"
        >
          Card {currentIndex + 1} of {items.length}
        </motion.p>
      )}
    </div>
  );
};

export default FourBoysGame;
