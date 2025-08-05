import React from 'react';
import Cards from './Cards';

// Función para calcular la posición en arco con superposición
const getArcPosition = (index, totalCards) => {
  if (totalCards === 0) return { transform: 'translate(0px, 0px)', zIndex: 10 };
  
  const totalAngle = Math.min(80, totalCards * 15); // Ajustar ángulo según cantidad de cartas
  const startAngle = -totalAngle / 2;
  const angleStep = totalCards > 1 ? totalAngle / (totalCards - 1) : 0;
  const currentAngle = startAngle + (angleStep * index);
  const radius = 150;
  const radians = (currentAngle * Math.PI) / 180;
  const x = Math.sin(radians) * radius;
  const y = Math.cos(radians) * radius;
  const rotation = currentAngle * 0.7;
  const centerIndex = (totalCards - 1) / 2;
  const distanceFromCenter = Math.abs(index - centerIndex);
  const baseZIndex = 10;
  const zIndex = baseZIndex + (totalCards - distanceFromCenter);
  
  return {
    transform: `translate(${x}px, ${-Math.abs(y)}px) rotate(${rotation}deg)`,
    zIndex: zIndex
  };
};

const CardArc = ({ cards, onCardSelect }) => {
  // Filtrar cartas válidas (no null/undefined)
  const validCards = cards?.filter(card => card != null) || [];
  
  if (validCards.length === 0) {
    return (
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="text-white text-center bg-red-600/80 px-4 py-2 rounded-lg">
          ¡No tienes más cartas!
        </div>
      </div>
    );
  }

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
      {/* Contenedor del arco de cartas dinámico */}
      <div className="relative flex justify-center items-end" style={{ 
        width: `${Math.max(400, validCards.length * 60)}px`, 
        height: '180px' 
      }}>
        {validCards.map((card, index) => {
          const arcPosition = getArcPosition(index, validCards.length);
          
          return (
            <div
              key={`${card.id}-${index}`}
              className="absolute transition-all duration-300 ease-out cursor-pointer"
              style={{
                transform: arcPosition.transform,
                zIndex: arcPosition.zIndex,
                transformOrigin: 'center bottom'
              }}
              onClick={() => onCardSelect(card, index)}
            >
              <div 
                className="transition-all duration-300 ease-out hover:scale-125 hover:-translate-y-12 hover:z-50 hover:drop-shadow-2xl"
                style={{
                  zIndex: 'inherit'
                }}
              >
                <Cards 
                  card={card} 
                  size="small"
                />
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Contador de cartas restantes */}
      <div className="text-center mt-2">
        <div className="bg-blue-600/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {validCards.length} cartas restantes
        </div>
      </div>
    </div>
  );
};

export default CardArc;