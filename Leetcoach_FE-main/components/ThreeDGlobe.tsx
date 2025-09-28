
import React from 'react';

const ThreeDGlobe: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <div 
        className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] relative"
        style={{ perspective: '1000px' }}
      >
        <div 
          className="absolute inset-0 animate-globe-spin"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Main Sphere */}
          <div className="absolute inset-0 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm"></div>

          {/* Glowing Core */}
          <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary/30 rounded-full blur-2xl"></div>

          {/* Latitude Lines */}
          {[...Array(7)].map((_, i) => (
            <div
              key={`lat-${i}`}
              className="absolute inset-0 border-t border-primary/20"
              style={{
                transform: `rotateX(${(i - 3) * 30}deg) translateZ(0)`,
                borderRadius: '50%',
              }}
            ></div>
          ))}

          {/* Longitude Lines */}
          {[...Array(12)].map((_, i) => (
            <div
              key={`lon-${i}`}
              className="absolute inset-0 border-t border-primary/20"
              style={{
                transform: `rotateY(${i * 30}deg) rotateX(90deg) translateZ(0)`,
                borderRadius: '50%',
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThreeDGlobe;
