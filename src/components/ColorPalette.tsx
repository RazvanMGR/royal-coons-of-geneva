import React from 'react';

const ColorPalette: React.FC = () => {
  const colors = [
    { name: 'Café torréfié', class: 'bg-ink', hex: '#3C2415' },
    { name: 'Crème doré', class: 'bg-cream', hex: '#F5E6D3' },
    { name: 'Rouille cuivrée', class: 'bg-rust', hex: '#C4621A' },
    { name: 'Miel', class: 'bg-sage', hex: '#D4A574' },
    { name: 'Ambre', class: 'bg-gold', hex: '#FF8C00' },
    { name: 'Terre cuite', class: 'bg-terracotta', hex: '#A0522D' },
    { name: 'Brique', class: 'bg-brick', hex: '#8B4513' },
  ];

  return (
    <div className="p-8 bg-cream rounded-lg">
      <h2 className="text-2xl font-display text-ink mb-6">Nouvelle Palette Chaude</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {colors.map((color) => (
          <div key={color.name} className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg ${color.class} border-2 border-ink/20`}></div>
            <div>
              <p className="font-medium text-ink">{color.name}</p>
              <p className="text-sm text-ink/70">{color.hex}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg font-display text-ink mb-4">Gradients</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-20 rounded-lg gradient-hero flex items-center justify-center">
            <span className="text-ink font-medium">Gradient Hero</span>
          </div>
          <div className="h-20 rounded-lg gradient-warm flex items-center justify-center">
            <span className="text-cream font-medium">Gradient Warm</span>
          </div>
          <div className="h-20 rounded-lg gradient-card flex items-center justify-center">
            <span className="text-ink font-medium">Gradient Card</span>
          </div>
          <div className="h-20 rounded-lg gradient-soft flex items-center justify-center">
            <span className="text-ink font-medium">Gradient Soft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPalette;
