import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, RotateCw } from 'lucide-react';
import { getSection } from '@/utils/gameData';
import FlipCard from '@/components/FlipCard';

export const TwoByTwoGame = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('truth');
  const [boysIndex, setBoysIndex] = useState(0);
  const [girlsIndex, setGirlsIndex] = useState(0);
  const [boysFlipped, setBoysFlipped] = useState(false);
  const [girlsFlipped, setGirlsFlipped] = useState(false);

  const boysItems = getSection('boys', activeTab);
  const girlsItems = getSection('girls', activeTab);
  
  const currentBoysItem = boysItems.length > 0 ? boysItems[boysIndex] : 'No prompts available';
  const currentGirlsItem = girlsItems.length > 0 ? girlsItems[girlsIndex] : 'No prompts available';

  const handleBoysFlip = () => {
    if (boysItems.length === 0) return;
    setBoysFlipped(true);
    
    setTimeout(() => {
      setBoysFlipped(false);
      setTimeout(() => {
        setBoysIndex((prev) => (prev + 1) % boysItems.length);
      }, 400);
    }, 3000);
  };

  const handleGirlsFlip = () => {
    if (girlsItems.length === 0) return;
    setGirlsFlipped(true);
    
    setTimeout(() => {
      setGirlsFlipped(false);
      setTimeout(() => {
        setGirlsIndex((prev) => (prev + 1) % girlsItems.length);
      }, 400);
    }, 3000);
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
    setBoysIndex(0);
    setGirlsIndex(0);
    setBoysFlipped(false);
    setGirlsFlipped(false);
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
        <h1 className="horror-title text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
          2 Boys & 2 Girls Mode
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

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl w-full">
        {/* Boys Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-2xl horror-subtitle text-primary mb-6">Boys</h2>
          
          <div className="w-full max-w-md mb-6">
            <FlipCard
              isFlipped={boysFlipped}
              frontContent={
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="text-5xl mb-4"
                    >
                      💀
                    </motion.div>
                    <p className="text-xl horror-subtitle text-primary">?</p>
                  </div>
                </div>
              }
              backContent={
                <div className="flex items-center justify-center h-full p-6">
                  <p className="text-base sm:text-lg text-center text-foreground leading-relaxed">
                    {currentBoysItem}
                  </p>
                </div>
              }
            />
          </div>

          <Button
            size="lg"
            onClick={handleBoysFlip}
            disabled={boysFlipped || boysItems.length === 0}
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-button"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Flip
          </Button>

          {boysItems.length > 0 && (
            <p className="text-muted-foreground text-sm mt-4">
              {boysIndex + 1} / {boysItems.length}
            </p>
          )}
        </motion.div>

        {/* Girls Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-2xl horror-subtitle text-primary mb-6">Girls</h2>
          
          <div className="w-full max-w-md mb-6">
            <FlipCard
              isFlipped={girlsFlipped}
              frontContent={
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: [0, -5, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="text-5xl mb-4"
                    >
                      💀
                    </motion.div>
                    <p className="text-xl horror-subtitle text-primary">?</p>
                  </div>
                </div>
              }
              backContent={
                <div className="flex items-center justify-center h-full p-6">
                  <p className="text-base sm:text-lg text-center text-foreground leading-relaxed">
                    {currentGirlsItem}
                  </p>
                </div>
              }
            />
          </div>

          <Button
            size="lg"
            onClick={handleGirlsFlip}
            disabled={girlsFlipped || girlsItems.length === 0}
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-button"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Flip
          </Button>

          {girlsItems.length > 0 && (
            <p className="text-muted-foreground text-sm mt-4">
              {girlsIndex + 1} / {girlsItems.length}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TwoByTwoGame;
