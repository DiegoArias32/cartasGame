import React from 'react';
import { useNavigate } from 'react-router-dom';

const GameEnd = ({ 
  gameWinner, 
  playerScores, 
  gameData, 
  roundHistory 
}) => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/home');
  };

  const handleNewGame = () => {
    navigate('/room');
  };

  // Ordenar jugadores por puntuación
  const sortedPlayers = gameData.players
    .map(player => ({
      ...player,
      score: playerScores[player.id] || 0
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-[#060E42] to-[#475BDF] rounded-2xl p-8 max-w-5xl mx-4 shadow-2xl border-4 border-yellow-400 max-h-[90vh] overflow-y-auto">
        
        {/* Título del juego terminado */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            🎮 ¡JUEGO TERMINADO! 🎮
          </h1>
          
          {/* Resultado del ganador */}
          {gameWinner?.isTie ? (
            <div className="bg-orange-500/20 border-2 border-orange-400 rounded-xl p-6">
              <h2 className="text-3xl font-bold text-orange-300 mb-3">
                🤝 ¡EMPATE FINAL! 🤝
              </h2>
              <div className="text-xl text-orange-200">
                <p className="mb-2">Múltiples jugadores empataron con la puntuación más alta:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {gameWinner.winners.map(winner => (
                    <span key={winner.id} className="bg-orange-400 text-black px-3 py-1 rounded-lg font-bold">
                      {winner.namePlayer}: {playerScores[winner.id]} pts
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : gameWinner ? (
            <div className="bg-green-500/20 border-2 border-green-400 rounded-xl p-6">
              <h2 className="text-3xl font-bold text-green-300 mb-3">
                🏆 ¡CAMPEÓN! 🏆
              </h2>
              <p className="text-2xl text-green-200 font-bold mb-2">
                {gameWinner.namePlayer}
              </p>
              <p className="text-xl text-green-200">
                Puntuación Final: {playerScores[gameWinner.id]} puntos
              </p>
            </div>
          ) : (
            <div className="bg-gray-500/20 border-2 border-gray-400 rounded-xl p-4">
              <p className="text-gray-300">Calculando resultados finales...</p>
            </div>
          )}
        </div>

        {/* Tabla de puntuaciones finales */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white text-center mb-4">
            📈 Clasificación Final
          </h3>
          <div className="bg-white/10 rounded-xl p-4">
            {sortedPlayers.map((player, index) => (
              <div 
                key={player.id}
                className={`flex items-center justify-between p-3 mb-2 rounded-lg transition-all duration-300 ${
                  index === 0 
                    ? 'bg-yellow-400/30 border-2 border-yellow-400' 
                    : index === 1
                    ? 'bg-gray-300/30 border-2 border-gray-300'
                    : index === 2
                    ? 'bg-orange-400/30 border-2 border-orange-400'
                    : 'bg-white/10 border border-white/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    index === 0 
                      ? 'bg-yellow-400 text-black' 
                      : index === 1
                      ? 'bg-gray-300 text-black'
                      : index === 2
                      ? 'bg-orange-400 text-black'
                      : 'bg-white/20 text-white'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-white font-semibold text-lg">
                    {player.namePlayer}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-xl">
                    {player.score} pts
                  </span>
                  {index === 0 && (
                    <span className="text-2xl">👑</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resumen de rondas */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white text-center mb-3">
            📜 Resumen de Rondas
          </h3>
          <div className="bg-white/10 rounded-xl p-4 max-h-48 overflow-y-auto">
            {roundHistory.map((round, index) => (
              <div key={index} className="flex justify-between items-center p-2 mb-2 bg-white/10 rounded-lg">
                <div className="text-white">
                  <span className="font-semibold">Ronda {round.round}</span>
                  <span className="text-gray-300 ml-2">({round.attribute})</span>
                </div>
                <div className="text-right">
                  {round.isTie ? (
                    <span className="text-orange-300 font-semibold">Empate</span>
                  ) : round.winner ? (
                    <span className="text-green-300 font-semibold">
                      {round.winner.playerName}
                    </span>
                  ) : (
                    <span className="text-gray-300">Sin datos</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleBackToHome}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            🏠 <span>Volver al Inicio</span>
          </button>
          <button
            onClick={handleNewGame}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            🆕 <span>Nuevo Juego</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameEnd;