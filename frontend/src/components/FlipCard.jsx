import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

export const FlipCard = ({ isFlipped, frontContent, backContent }) => {
  return (
    <div className="flip-card w-full aspect-[3/4] max-h-[500px]">
      <motion.div 
        className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}
        initial={false}
      >
        {/* Front Side */}
        <div className="flip-card-front">
          <Card 
            className="w-full h-full bg-gradient-to-br from-card to-card/50 border-primary/30 shadow-xl"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            {frontContent}
          </Card>
        </div>

        {/* Back Side */}
        <div className="flip-card-back">
          <Card 
            className="w-full h-full bg-gradient-to-br from-accent/20 to-card border-primary/50 shadow-xl"
            style={{ boxShadow: 'var(--shadow-red-glow)' }}
          >
            {backContent}
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default FlipCard;
