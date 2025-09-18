import React from 'react';
import { motion } from 'framer-motion';

function CustomCoinPresentation() {
  return (
    <div className="relative w-full h-full bg-transparent flex items-center justify-center">
      {/* Coin Container */}
      <div className="relative" style={{ perspective: '1000px' }}>
        <motion.div
          className="relative preserve-3d"
          style={{
            width: '320px',
            height: '320px',
            transformStyle: 'preserve-3d'
          }}
          animate={{
            rotateY: [0, 360]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {/* Front Side */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
              boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)'
            }}
          >
            <img 
              src="https://violet-fascinating-galliform-784.mypinata.cloud/ipfs/bafkreicaogfu6hsfvdc47tkk2gdq3basq5vgflhgfciytme6rkb4nqbqhe"
              alt="Custom Coin Vorderseite"
              className="w-full h-full object-contain rounded-full bg-white p-8"
            />
          </div>

          {/* Back Side */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 50%, #e9ecef 100%)',
              boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-6xl text-gray-400">✨</div>
            </div>
          </div>

          {/* Coin Edge Layers */}
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                transform: `translateZ(-${i + 2}px)`,
                height: '320px',
                width: '320px',
                background: `linear-gradient(to bottom, 
                  rgb(${255 - i * 2}, ${255 - i * 2}, ${255 - i * 2}), 
                  rgb(${240 - i * 2}, ${240 - i * 2}, ${240 - i * 2}))`,
                border: '1px solid rgba(200, 200, 200, 0.3)'
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default CustomCoinPresentation;
