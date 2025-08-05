import React from 'react';

const GameHeader = ({ 
  currentRound, 
  selectedAttribute, 
  currentPlayer, 
  showLaunchAnimation, 
  timeLeft, 
  onExitClick,
  playerScores = {},
  gamePhase = 'selection',
  roundAttributeLocked = false
}) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-20">
      <div className="bg-gradient-to-r from-[#1565c0] to-[#1976d2] border border-[#2196f3] mx-1 mt-1 shadow-lg">
        <div className="flex justify-between items-center px-3 py-1">
          {/* Botón Home minimalista */}
          <button
            onClick={onExitClick}
            className="bg-gray-700 hover:bg-gray-800 text-white p-1 rounded text-lg transition-colors duration-200"
            title="Salir del juego"
          >
            🏠
          </button>
          
          {/* Información central SÚPER COMPACTA */}
          <div className="text-center text-white flex-1">
            <div className="text-sm font-bold flex items-center justify-center gap-4">
              {/* Información de ronda */}
              <span className="bg-blue-800/50 px-2 py-1 rounded">
                🎯 Ronda {currentRound}/8
              </span>
              
              {/* Atributo actual */}
              {selectedAttribute ? (
                <span className={`px-2 py-1 rounded ${
                  roundAttributeLocked 
                    ? 'bg-green-800/50 border border-green-400' 
                    : 'bg-purple-800/50'
                }`}>
                  {roundAttributeLocked ? '🔒' : '⚡'} {selectedAttribute}
                </span>
              ) : gamePhase === 'attributeSelection' ? (
                <span className="bg-yellow-800/50 px-2 py-1 rounded animate-pulse">
                  🎯 Seleccionando...
                </span>
              ) : null}
              
              {/* Turno actual (solo durante selección) */}
              {currentPlayer && !showLaunchAnimation && gamePhase === 'selection' && (
                <span className="bg-green-800/50 px-2 py-1 rounded">
                  👤 {currentPlayer.namePlayer}
                </span>
              )}
              
              {/* Estado del juego */}
              {gamePhase === 'attributeSelection' && (
                <span className="bg-yellow-800/50 px-2 py-1 rounded animate-pulse">
                  🎯 Eligiendo Atributo
                </span>
              )}
              
              {gamePhase === 'roundResults' && (
                <span className="bg-yellow-800/50 px-2 py-1 rounded animate-pulse">
                  🏆 Resultados
                </span>
              )}
              
              {gamePhase === 'gameEnd' && (
                <span className="bg-red-800/50 px-2 py-1 rounded animate-pulse">
                  🎮 Final
                </span>
              )}
            </div>
          </div>
          
          {/* Timer compacto */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 px-2 py-1 rounded text-white font-bold text-xs">
            ⏰ {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
          </div>
        </div>
        
        {/* Barra de progreso de la ronda */}
        <div className="bg-blue-900/30 h-1">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-400 h-full transition-all duration-500"
            style={{ width: `${(currentRound / 8) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default GameHeader;