import React from 'react';
import { motion } from 'framer-motion';

function DualCoinPresentation() {
  return (
    <div className="relative w-full h-full bg-transparent flex items-center justify-center gap-12">
      {/* First Coin */}
      <div className="relative" style={{ perspective: '1000px' }}>
        <motion.div
          className="relative preserve-3d"
          style={{
            width: '280px',
            height: '280px',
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
          {/* Front Side - First Coin */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
            }}
          >
            <img 
              src="https://violet-fascinating-galliform-784.mypinata.cloud/ipfs/bafybeiatu72esikmrttjzonxxom22ka3dsru54ef545nax7oxq76nvbhhm"
              alt="First Coin Vorderseite"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* Back Side - First Coin */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 50%, #e9ecef 100%)'
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-5xl text-gray-400">✨</div>
            </div>
          </div>

          {/* Coin Edge Layers - First Coin */}
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                transform: `translateZ(-${i + 2}px)`,
                height: '280px',
                width: '280px',
                background: `linear-gradient(to bottom, 
                  rgb(${255 - i * 2}, ${255 - i * 2}, ${255 - i * 2}), 
                  rgb(${240 - i * 2}, ${240 - i * 2}, ${240 - i * 2}))`,
                border: '1px solid rgba(200, 200, 200, 0.3)'
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Second Coin */}
      <div className="relative" style={{ perspective: '1000px' }}>
        <motion.div
          className="relative preserve-3d"
          style={{
            width: '280px',
            height: '280px',
            transformStyle: 'preserve-3d'
          }}
          animate={{
            rotateY: [360, 0]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {/* Front Side - Second Coin */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
            }}
          >
            <img 
              src="https://violet-fascinating-galliform-784.mypinata.cloud/ipfs/bafybeie3xzdol2xmvnlndwj7r2coit4nalj2hyafup2bbpxv33yq5sxn4u"
              alt="Second Coin Vorderseite"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* Back Side - Second Coin */}
          <div 
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 50%, #e9ecef 100%)'
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-5xl text-gray-400">✨</div>
            </div>
          </div>

          {/* Coin Edge Layers - Second Coin */}
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                transform: `translateZ(-${i + 2}px)`,
                height: '280px',
                width: '280px',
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

export default DualCoinPresentation;
