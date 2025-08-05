import React from 'react';

const AttributeSelection = ({ 
  currentRound, 
  onAttributeSelect,
  currentPlayer 
}) => {
  const attributes = [
    { 
      name: 'PODER', 
      icon: '⚡', 
      color: 'from-red-500 to-red-600',
      hoverColor: 'from-red-600 to-red-700',
      description: 'Fuerza bruta de la carta'
    },
    { 
      name: 'ATAQUE', 
      icon: '⚔️', 
      color: 'from-orange-500 to-orange-600',
      hoverColor: 'from-orange-600 to-orange-700',
      description: 'Capacidad de daño'
    },
    { 
      name: 'SALUD', 
      icon: '❤️', 
      color: 'from-green-500 to-green-600',
      hoverColor: 'from-green-600 to-green-700',
      description: 'Resistencia y vitalidad'
    },
    { 
      name: 'RESISTENCIA', 
      icon: '🛡️', 
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'from-blue-600 to-blue-700',
      description: 'Defensa y aguante'
    },
    { 
      name: 'ALCANCE', 
      icon: '🎯', 
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'from-purple-600 to-purple-700',
      description: 'Distancia de combate'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-[#060E42] to-[#475BDF] rounded-2xl p-8 max-w-4xl mx-4 shadow-2xl border-4 border-yellow-400">
        
        {/* Título */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            🎯 Selección de Atributo
          </h2>
          <div className="text-xl text-yellow-300 font-semibold mb-2">
            Ronda {currentRound} de 8
          </div>
          <div className="text-lg text-white">
            {currentPlayer?.namePlayer}, elige el atributo para esta ronda
          </div>
          <div className="text-sm text-gray-300 mt-2">
            Todos los jugadores usarán el mismo atributo en esta ronda
          </div>
        </div>

        {/* Grid de atributos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {attributes.map((attribute) => (
            <button
              key={attribute.name}
              onClick={() => onAttributeSelect(attribute.name)}
              className={`bg-gradient-to-br ${attribute.color} hover:${attribute.hoverColor} 
                         text-white rounded-xl p-6 transition-all duration-300 
                         transform hover:scale-105 hover:shadow-2xl 
                         border-2 border-transparent hover:border-yellow-400
                         focus:outline-none focus:ring-4 focus:ring-yellow-400/50
                         active:scale-95`}
            >
              {/* Icono */}
              <div className="text-6xl mb-4 text-center">
                {attribute.icon}
              </div>
              
              {/* Nombre del atributo */}
              <div className="text-2xl font-bold text-center mb-2">
                {attribute.name}
              </div>
              
              {/* Descripción */}
              <div className="text-sm text-center opacity-90">
                {attribute.description}
              </div>
            </button>
          ))}
        </div>

        {/* Información adicional */}
        <div className="text-center">
          <div className="bg-blue-600/20 border border-blue-400/50 rounded-xl p-4 text-blue-200">
            <div className="font-semibold mb-2">💡 Consejo:</div>
            <div className="text-sm">
              Elige estratégicamente el atributo donde creas que tus cartas tienen ventaja. 
              Todos los jugadores deberán usar sus cartas según este atributo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttributeSelection;