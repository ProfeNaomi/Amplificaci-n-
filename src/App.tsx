import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const [numeratorStr, setNumeratorStr] = useState("1");
  const [denominatorStr, setDenominatorStr] = useState("2");

  const numerator = isNaN(parseInt(numeratorStr)) ? 0 : parseInt(numeratorStr);
  const denominator = isNaN(parseInt(denominatorStr)) || parseInt(denominatorStr) === 0 ? 1 : parseInt(denominatorStr);

  const multipliers = [1, 2, 3, 4, 5];
  const width = 1600;
  const height = 800;
  const paddingX = 100; 
  const usableWidth = 1100;
  const circlesCx = 1420;
  
  const value = numerator / denominator;
  const maxNumber = Math.max(7, Math.ceil(value));

  const getX = (v: number) => paddingX + (v / maxNumber) * usableWidth;

  const renderCircles = (currentNum: number, currentDen: number, cy: number) => {
    const numCircles = Math.max(1, Math.ceil(currentNum / currentDen));
    if (numCircles > 12) return null; // Avoid rendering too many circles

    let radius = 65;
    let gap = 15;
    
    // Scale down if there are many circles
    const maxTotalWidth = 320;
    if (numCircles * 2 * radius + (numCircles - 1) * gap > maxTotalWidth) {
      radius = (maxTotalWidth - (numCircles - 1) * gap) / (2 * numCircles);
    }

    const totalWidth = numCircles * 2 * radius + (numCircles - 1) * gap;
    const startX = circlesCx - totalWidth / 2 + radius;

    const circles = [];
    for (let c = 0; c < numCircles; c++) {
      const paintedInThisCircle = Math.max(0, Math.min(currentDen, currentNum - c * currentDen));
      
      const slices = [];
      if (currentDen === 1) {
        slices.push(
          <circle key="0" cx={0} cy={0} r={radius} fill={paintedInThisCircle > 0 ? "#34d399" : "white"} stroke="#059669" strokeWidth="2" />
        );
      } else {
        for (let i = 0; i < currentDen; i++) {
          const isPainted = i < paintedInThisCircle;
          const startAngle = 2 * Math.PI * (i / currentDen) - Math.PI / 2;
          const endAngle = 2 * Math.PI * ((i + 1) / currentDen) - Math.PI / 2;
          const startXSlice = Math.cos(startAngle) * radius;
          const startYSlice = Math.sin(startAngle) * radius;
          const endXSlice = Math.cos(endAngle) * radius;
          const endYSlice = Math.sin(endAngle) * radius;
          const largeArcFlag = (1 / currentDen) > 0.5 ? 1 : 0;
          
          const pathData = [
            `M 0 0`,
            `L ${startXSlice.toFixed(3)} ${startYSlice.toFixed(3)}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endXSlice.toFixed(3)} ${endYSlice.toFixed(3)}`,
            `Z`
          ].join(' ');

          slices.push(
            <path 
              key={i} 
              d={pathData} 
              fill={isPainted ? "#34d399" : "white"} 
              stroke="#059669" 
              strokeWidth="2" 
            />
          );
        }
      }
      circles.push(
        <g key={c} transform={`translate(${startX + c * (2 * radius + gap)}, ${cy})`}>
          {slices}
        </g>
      );
    }
    return circles;
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-blue-50 overflow-hidden font-sans selection:bg-teal-200">
      {/* Distinct Title Box */}
      <header className="bg-gradient-to-r from-blue-800 to-teal-700 text-white py-4 px-8 shadow-lg z-20 shrink-0">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-center uppercase">
          Amplificación de Fracciones
        </h1>
      </header>

      {/* Controls and Immediate Results */}
      <div className="bg-white shadow-md z-10 py-4 px-6 flex flex-wrap items-center justify-center gap-6 md:gap-10 shrink-0">
        {/* Input Fraction */}
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold text-blue-900 uppercase tracking-wider">Fracción:</span>
          <div className="flex flex-col items-center">
            <input 
              type="number" 
              value={numeratorStr} 
              onChange={e => setNumeratorStr(e.target.value)}
              className="w-16 text-center text-3xl font-bold bg-blue-100 rounded-lg border-2 border-transparent focus:border-teal-500 focus:ring-0 outline-none text-blue-900 py-1 transition-colors"
              min="0"
            />
            <div className="w-16 h-1 bg-blue-900 my-1 rounded-full"></div>
            <input 
              type="number" 
              value={denominatorStr} 
              onChange={e => setDenominatorStr(e.target.value)}
              className="w-16 text-center text-3xl font-bold bg-blue-100 rounded-lg border-2 border-transparent focus:border-teal-500 focus:ring-0 outline-none text-blue-900 py-1 transition-colors"
              min="1"
            />
          </div>
        </div>

        {/* Amplified Results Sequence */}
        <div className="flex items-center gap-3 md:gap-5 bg-blue-50/80 px-6 py-2 rounded-2xl border border-blue-200">
          <div className="flex flex-col items-center text-blue-900 font-bold text-2xl">
            <span>{numerator}</span>
            <div className="w-10 h-0.5 bg-blue-900 my-1"></div>
            <span>{denominator}</span>
          </div>
          
          {multipliers.slice(1).map(m => (
            <React.Fragment key={m}>
              <span className="text-teal-600 font-black text-3xl">=</span>
              <div className="flex flex-col items-center text-teal-800 font-bold text-2xl">
                <span>{numerator * m}</span>
                <div className="w-10 h-0.5 bg-teal-800 my-1"></div>
                <span>{denominator * m}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Visualization Area */}
      <div className="flex-1 w-full p-4 md:p-8 overflow-hidden flex items-center justify-center">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full max-h-full drop-shadow-sm"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Vertical highlight line */}
          <motion.line
            animate={{ x1: getX(value), x2: getX(value) }}
            y1={40}
            y2={height - 40}
            stroke="#10b981" // emerald-500
            strokeWidth="5"
            strokeDasharray="12 12"
            transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
          />

          {multipliers.map((m, i) => {
            const y = 120 + i * 140;
            const currentNum = numerator * m;
            const currentDen = denominator * m;
            
            // Generate ticks
            const fractionTicks = [];
            if (currentDen <= 100) {
              for (let k = 0; k <= maxNumber * currentDen; k++) {
                if (k % currentDen !== 0) {
                  fractionTicks.push(
                    <line 
                      key={`frac-${k}`} 
                      x1={getX(k / currentDen)} 
                      y1={y - 15} 
                      x2={getX(k / currentDen)} 
                      y2={y + 15} 
                      stroke="#93c5fd" // blue-300
                      strokeWidth="4" 
                      strokeLinecap="round"
                    />
                  );
                }
              }
            }

            const integerTicks = [];
            for (let k = 0; k <= maxNumber; k++) {
              integerTicks.push(
                <g key={`int-${k}`}>
                  <line 
                    x1={getX(k)} 
                    y1={y - 28} 
                    x2={getX(k)} 
                    y2={y + 28} 
                    stroke="#1e3a8a" // blue-900
                    strokeWidth="6" 
                    strokeLinecap="round"
                  />
                  <text x={getX(k)} y={y + 75} textAnchor="middle" className="text-5xl font-bold fill-blue-900">
                    {k}
                  </text>
                </g>
              );
            }

            return (
              <g key={`line-${m}`}>
                {/* Label for the line */}
                <text x={paddingX - 40} y={y + 12} textAnchor="end" className="text-5xl font-bold fill-teal-700">
                  {m === 1 ? 'x1' : `x${m}`}
                </text>

                {/* Main horizontal line */}
                <line 
                  x1={getX(0)} 
                  y1={y} 
                  x2={getX(maxNumber)} 
                  y2={y} 
                  stroke="#1e3a8a" // blue-900
                  strokeWidth="8" 
                  strokeLinecap="round"
                />
                
                {/* Ticks */}
                {fractionTicks}
                {integerTicks}

                {/* Highlighted fraction */}
                <motion.g 
                  animate={{ x: getX(value), y: y }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                >
                  <circle cx="0" cy="0" r="18" fill="#059669" />
                  <g transform="translate(0, -75)">
                    <rect x="-70" y="-40" width="140" height="80" rx="40" fill="#059669" />
                    <text x="0" y="12" textAnchor="middle" className="text-4xl font-bold fill-white">
                      {currentNum}/{currentDen}
                    </text>
                  </g>
                </motion.g>

                {/* Fraction visualization (circles) */}
                {renderCircles(currentNum, currentDen, y)}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
