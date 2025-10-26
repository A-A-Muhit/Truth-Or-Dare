import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, UserRoundPlus } from 'lucide-react';

export const ModeSelection = () => {
  const navigate = useNavigate();

  const modes = [
    {
      title: '4 Boys',
      description: 'Truth or Dare for a group of 4 boys',
      icon: Users,
      path: '/4boys',
      gradient: 'from-primary/20 to-accent/10'
    },
    {
      title: '2 Boys & 2 Girls',
      description: 'Mixed group challenge with separate categories',
      icon: UserRoundPlus,
      path: '/2b2g',
      gradient: 'from-accent/20 to-primary/10'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="horror-title text-5xl sm:text-6xl md:text-7xl font-bold mb-4">
          Choose Your Mode
        </h1>
        <p className="text-muted-foreground text-lg">Select your game configuration</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
        {modes.map((mode, index) => {
          const Icon = mode.icon;
          return (
            <motion.div
              key={mode.path}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <Card 
                className={`bg-gradient-to-br ${mode.gradient} border-primary/30 hover:border-primary/60 transition-all duration-300 cursor-pointer group h-full`}
                onClick={() => navigate(mode.path)}
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <CardHeader>
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-4 bg-primary/20 rounded-full group-hover:bg-primary/30 transition-colors">
                      <Icon className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-3xl horror-subtitle text-center text-primary">
                    {mode.title}
                  </CardTitle>
                  <CardDescription className="text-center text-foreground/80 text-base">
                    {mode.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-button"
                    size="lg"
                  >
                    Start Game
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12"
      >
        <Button
          variant="outline"
          onClick={() => navigate('/')}
          className="border-primary/50 hover:bg-card hover:border-primary text-foreground"
        >
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
};

export default ModeSelection;
