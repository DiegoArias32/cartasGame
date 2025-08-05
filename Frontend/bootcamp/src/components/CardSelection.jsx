import React from 'react';
import Cards from './Cards';

const CardSelection = ({ 
  selectedCard, 
  selectedAttribute, 
  onAttributeClick, 
  onConfirm, 
  onCancel,
  attributeLocked = false
}) => {
  return (
    <div>
      <div className="text-lg mb-4 bg-purple-600 bg-opacity-80 px-3 py-2 rounded-lg shadow-lg">
        {attributeLocked ? (
          <div>
            🔒 Atributo fijo: <span className="font-bold text-yellow-300">{selectedAttribute}</span>
            <div className="text-sm text-yellow-200 mt-1">
              El atributo está bloqueado para toda la ronda
            </div>
          </div>
        ) : (
          "¡Elige tu atributo y lanza la carta!"
        )}
      </div>
      
      {selectedCard && (
        <div className="relative mb-4">
          <div className="flex items-center justify-center gap-8">
            {/* Carta seleccionada */}
            <div className="relative transform rotate-12 hover:rotate-0 transition-transform duration-500 flex justify-center mb-4">
              <Cards 
                card={selectedCard} 
                size="large" 
                isSelected={true}
                onAttributeClick={attributeLocked ? null : onAttributeClick}
                selectedAttribute={selectedAttribute}
              />
            </div>
            {/* Botones al lado de la carta */}
            <div className="flex flex-col gap-3">
              <button
                onClick={onConfirm}
                disabled={!selectedAttribute}
                className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 border-2 shadow-lg hover:shadow-2xl transform hover:scale-110 active:scale-95 flex items-center gap-2 text-sm ${
                  selectedAttribute 
                    ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-green-700 cursor-pointer'
                    : 'bg-gray-400 text-gray-200 border-gray-500 cursor-not-allowed'
                }`}
              >
                🚀 <span>Lanzar</span>
              </button>
              <button
                onClick={onCancel}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2 rounded-lg font-bold transition-all duration-300 border-2 border-red-700 shadow-lg hover:shadow-2xl transform hover:scale-110 active:scale-95 flex items-center gap-2 text-sm"
              >
                ❌ <span>Cancelar</span>
              </button>
            </div>
          </div>
          <div className="text-center mt-4">
            <div className="text-lg bg-purple-600 bg-opacity-80 px-3 py-2 rounded-lg shadow-lg text-white inline-block">
              {attributeLocked ? (
                <div>
                  Atributo de la ronda: <span className="font-bold text-yellow-300">{selectedAttribute}</span>
                  {selectedCard && (
                    <div className="text-sm mt-1">
                      Valor: <span className="font-bold text-green-300">
                        {getAttributeDisplayValue(selectedCard, selectedAttribute)}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  Atributo seleccionado: <span className="font-bold text-yellow-300">{selectedAttribute || 'Ninguno'}</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Función auxiliar para obtener el valor del atributo para mostrar
const getAttributeDisplayValue = (card, attribute) => {
  const mapping = {
    'ATAQUE': card.damage,
    'SALUD': card.health,
    'PODER': card.power,
    'RESISTENCIA': card.endurance,
    'ALCANCE': card.scope
  };
  return mapping[attribute] || 0;
};

export default CardSelection;