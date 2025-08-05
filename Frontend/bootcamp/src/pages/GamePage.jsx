import React from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import GameHeader from '../components/GameHeader';
import LaunchAnimation from '../components/LaunchAnimation';
import GameResults from '../components/GameResults';
import CardSelection from '../components/CardSelection';
import CardArc from '../components/CardArc';
import PlayerIndicators from '../components/PlayerIndicators';
import ExitModal from '../components/ExitModal';
import CardStack from '../components/CardStack';
import RoundResults from '../components/RoundResults';
import GameEnd from '../components/GameEnd';
import AttributeSelection from '../components/AttributeSelection';
import music from '../assets/battle.mp3';

export const GamePage = () => {
  const {
    // Estados existentes
    gameData,
    currentRound,
    timeLeft,
    selectedAttribute,
    setSelectedAttribute,
    playerCards,
    usedCards,
    currentPlayerIndex,
    selectedCard,
    showCardDetail,
    playedCards,
    gamePhase,
    launchedCard,
    showLaunchAnimation,
    showExitModal,
    
    // Nuevos estados de rondas
    roundWinner,
    showRoundResults,
    playerScores,
    gameWinner,
    showGameEnd,
    roundHistory,
    
    // Funciones existentes
    handleCardSelect,
    handleCloseCardDetail,
    handleShowExitModal,
    handleCancelExit,
    handleConfirmExit,
    handleConfirmCard,
    
    // Nuevas funciones de rondas
    startNextRound,
    endGame,
    handleAttributeSelection,
    
    // Nuevo estado
    roundAttributeLocked
  } = useGameLogic();

  if (!gameData) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-[#060E42] to-[#475BDF]">
        <div className="text-white text-2xl">Cargando...</div>
      </div>
    );
  }

  const { players } = gameData;
  const currentPlayer = players[currentPlayerIndex];

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://images5.alphacoders.com/128/1284524.jpg')`,
      }}
    >
      {/* Contenido principal */}
      <div className="relative z-10 w-full h-full min-h-screen">
        {/* Audio de fondo */}
        <audio src={music} autoPlay loop />

        {/* Header del juego */}
        <GameHeader 
          currentRound={currentRound}
          selectedAttribute={selectedAttribute}
          currentPlayer={currentPlayer}
          showLaunchAnimation={showLaunchAnimation}
          timeLeft={timeLeft}
          onExitClick={handleShowExitModal}
          playerScores={playerScores}
          gamePhase={gamePhase}
          roundAttributeLocked={roundAttributeLocked}
        />

        {/* Selección de atributo para la ronda */}
        {gamePhase === 'attributeSelection' && (
          <AttributeSelection 
            currentRound={currentRound}
            onAttributeSelect={handleAttributeSelection}
            currentPlayer={currentPlayer}
          />
        )}

        {/* Animación de carta lanzada */}
        {showLaunchAnimation && launchedCard && (
          <LaunchAnimation launchedCard={launchedCard} />
        )}

        {/* Resultados de la ronda */}
        {showRoundResults && (
          <RoundResults 
            roundWinner={roundWinner}
            playedCards={playedCards}
            currentRound={currentRound}
            selectedAttribute={selectedAttribute}
            onNextRound={startNextRound}
            playerScores={playerScores}
          />
        )}

        {/* Final del juego */}
        {showGameEnd && (
          <GameEnd 
            gameWinner={gameWinner}
            playerScores={playerScores}
            gameData={gameData}
            roundHistory={roundHistory}
          />
        )}

        {/* Mazo de cartas jugadas en el centro */}
        {playedCards.length > 0 && 
         !showLaunchAnimation && 
         !showRoundResults && 
         !showGameEnd && (
          <CardStack 
            playedCards={playedCards} 
            showCardDetail={showCardDetail}
            showLaunchAnimation={showLaunchAnimation}
          />
        )}

        {/* Mesa con cartas jugadas (solo para resultados finales de ronda anterior) */}
        {gamePhase === 'results' && 
         playedCards.length > 0 && 
         !showLaunchAnimation && 
         !showRoundResults && 
         !showGameEnd && (
          <GameResults playedCards={playedCards} />
        )}

        {/* Área central */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center text-white z-10">
          {gamePhase !== 'results' && 
           gamePhase !== 'roundResults' && 
           gamePhase !== 'gameEnd' && 
           gamePhase !== 'attributeSelection' &&
           !showLaunchAnimation && (
            <>
              {!showCardDetail ? (
                <div>
                  <div className="text-lg mb-3 bg-gradient-to-r from-white/20 to-white/10 px-4 py-2 rounded-lg backdrop-blur-sm text-white font-semibold shadow-md">
                    ¡Selecciona tu carta!
                  </div>
                  
                  {/* Mostrar información de la ronda actual */}
                  <div className="text-sm bg-blue-600/80 px-3 py-2 rounded-lg mb-2">
                    <div>🎯 Ronda {currentRound} de 8</div>
                    <div>⚡ Atributo: <span className="font-bold text-yellow-300">{selectedAttribute}</span></div>
                    <div>👤 Turno de: <span className="font-bold text-green-300">{currentPlayer?.namePlayer}</span></div>
                    <div className="text-xs text-yellow-200 mt-1">
                      🔒 Atributo fijo para toda la ronda
                    </div>
                  </div>
                  
                  {/* Mostrar puntuaciones actuales */}
                  <div className="text-xs bg-purple-600/70 px-3 py-2 rounded-lg">
                    <div className="font-semibold mb-1">📊 Puntuaciones:</div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {Object.entries(playerScores).map(([playerId, score]) => {
                        const player = players.find(p => p.id.toString() === playerId);
                        return player ? (
                          <span key={playerId} className="bg-white/20 px-2 py-1 rounded text-xs">
                            {player.namePlayer}: {score}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <CardSelection 
                  selectedCard={selectedCard}
                  selectedAttribute={selectedAttribute}
                  onAttributeClick={() => {}} // Deshabilitado - no se puede cambiar
                  onConfirm={handleConfirmCard}
                  onCancel={handleCloseCardDetail}
                  attributeLocked={true} // Nueva prop para indicar que está bloqueado
                />
              )}
            </>
          )}
        </div>

        {/* Arco de cartas del jugador */}
        {gamePhase === 'selection' && 
         !showCardDetail && 
         !showLaunchAnimation &&
         !showRoundResults &&
         !showGameEnd &&
         selectedAttribute && // Solo mostrar si hay atributo seleccionado
         currentPlayer && 
         playerCards[currentPlayer.id] && (
          <CardArc 
            cards={playerCards[currentPlayer.id]}
            onCardSelect={handleCardSelect}
          />
        )}

        {/* Indicadores de jugadores */}
        {!showGameEnd && (
          <PlayerIndicators 
            players={players}
            currentPlayerIndex={currentPlayerIndex}
            playedCards={playedCards}
          />
        )}

        {/* Modal de confirmación de salida */}
        <ExitModal 
          isOpen={showExitModal}
          onCancel={handleCancelExit}
          onConfirm={handleConfirmExit}
        />
      </div>
    </div>
  );
};