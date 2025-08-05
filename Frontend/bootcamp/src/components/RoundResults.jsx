import React from 'react';
import Cards from './Cards';

const RoundResults = ({ 
  roundWinner, 
  playedCards, 
  currentRound, 
  selectedAttribute, 
  onNextRound, 
  playerScores 
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-[#060E42] to-[#475BDF] rounded-2xl p-8 max-w-4xl mx-4 shadow-2xl border-4 border-yellow-400">
        
        {/* Título de la ronda */}
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold text-white mb-2">
            🏆 Resultados Ronda {currentRound} 🏆
          </h2>
          <div className="text-xl text-yellow-300 font-semibold">
            Atributo: {selectedAttribute}
          </div>
        </div>

        {/* Resultado del ganador */}
        <div className="text-center mb-8">
          {roundWinner?.isTie ? (
            <div className="bg-orange-500/20 border-2 border-orange-400 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-orange-300 mb-2">
                ¡EMPATE!
              </h3>
              <p className="text-orange-200">
                Múltiples jugadores tuvieron el mismo valor máximo: {roundWinner.maxValue}
              </p>
            </div>
          ) : roundWinner ? (
            <div className="bg-green-500/20 border-2 border-green-400 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-green-300 mb-2">
                🎉 ¡GANADOR DE LA RONDA! 🎉
              </h3>
              <p className="text-xl text-green-200 font-semibold">
                {roundWinner.playerName}
              </p>
              <p className="text-green-200">
                {selectedAttribute}: {roundWinner.attributeValue}
              </p>
            </div>
          ) : (
            <div className="bg-gray-500/20 border-2 border-gray-400 rounded-xl p-4">
              <p className="text-gray-300">Procesando resultados...</p>
            </div>
          )}
        </div>

        {/* Cartas jugadas */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white text-center mb-4">
            Cartas Jugadas
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {playedCards.map((card, index) => {
              const isWinner = roundWinner && !roundWinner.isTie && card.playerId === roundWinner.playerId;
              const isTiedCard = roundWinner?.isTie && card.attributeValue === roundWinner.maxValue;
              
              return (
                <div 
                  key={index} 
                  className={`text-center p-2 rounded-xl transition-all duration-300 ${
                    isWinner 
                      ? 'bg-green-400/30 border-2 border-green-400 transform scale-105' 
                      : isTiedCard
                      ? 'bg-orange-400/30 border-2 border-orange-400'
                      : 'bg-white/10 border border-white/30'
                  }`}
                >
                  <Cards card={card} size="medium" />
                  <div className="text-white text-sm mt-2 font-semibold bg-black bg-opacity-50 px-2 py-1 rounded">
                    {card.playerName}
                  </div>
                  <div className={`text-sm mt-1 font-bold px-2 py-1 rounded ${
                    isWinner || isTiedCard
                      ? 'bg-yellow-400 text-black'
                      : 'bg-white text-black'
                  }`}>
                    {card.attribute}: {card.attributeValue}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Puntuaciones actuales */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white text-center mb-3">
            📊 Puntuaciones Actuales
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {Object.entries(playerScores).map(([playerId, score]) => {
              const player = playedCards.find(card => card.playerId.toString() === playerId);
              if (!player) return null;
              
              return (
                <div 
                  key={playerId}
                  className="bg-white/20 rounded-lg px-3 py-2 text-center border border-white/30"
                >
                  <div className="text-white font-semibold text-sm">
                    {player.playerName}
                  </div>
                  <div className="text-yellow-300 font-bold text-lg">
                    {score} pts
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Botón continuar */}
        <div className="text-center">
          <button
            onClick={onNextRound}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-xl font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95"
          >
            {currentRound < 8 ? '➡️ Siguiente Ronda' : '🏁 Ver Resultados Finales'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoundResults;