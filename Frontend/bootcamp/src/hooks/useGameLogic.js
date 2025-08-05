 import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useGameLogic = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Estados del juego
  const [gameData, setGameData] = useState(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedAttribute, setSelectedAttribute] = useState(null);
  const [playerCards, setPlayerCards] = useState({});
  const [usedCards, setUsedCards] = useState({});
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showCardDetail, setShowCardDetail] = useState(false);
  const [playedCards, setPlayedCards] = useState([]);
  const [gamePhase, setGamePhase] = useState('attributeSelection');
  const [launchedCard, setLaunchedCard] = useState(null);
  const [showLaunchAnimation, setShowLaunchAnimation] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  
  // Nuevos estados para manejo de rondas
  const [roundWinner, setRoundWinner] = useState(null);
  const [showRoundResults, setShowRoundResults] = useState(false);
  const [playerScores, setPlayerScores] = useState({});
  const [gameWinner, setGameWinner] = useState(null);
  const [showGameEnd, setShowGameEnd] = useState(false);
  const [roundHistory, setRoundHistory] = useState([]);
  const [roundAttributeLocked, setRoundAttributeLocked] = useState(false);

  // Datos de navegación
  useEffect(() => {
    if (location.state) {
      setGameData(location.state);
      if (location.state.players) {
        const initialPlayerCards = {};
        const initialUsedCards = {};
        const initialScores = {};
        
        location.state.players.forEach(player => {
          initialPlayerCards[player.id] = [];
          initialUsedCards[player.id] = [];
          initialScores[player.id] = 0;
        });
        
        setPlayerCards(initialPlayerCards);
        setUsedCards(initialUsedCards);
        setPlayerScores(initialScores);
      }
    } else {
      navigate('/home');
    }
  }, [location, navigate]);

  // Cargar cartas asignadas del backend
  useEffect(() => {
    const loadPlayerCards = async () => {
      if (gameData?.game?.id) {
        try {
          console.log('Cargando cartas del juego:', gameData.game.id);
          
          const response = await fetch(`https://localhost:7221/api/PlayerCard/game/${gameData.game.id}`);
          
          if (!response.ok) {
            throw new Error(`Error al cargar cartas: ${response.status} - ${response.statusText}`);
          }
          
          const gamePlayerCards = await response.json();
          console.log('Cartas cargadas del backend:', gamePlayerCards);
          
          const organizedPlayerCards = {};
          const organizedUsedCards = {};
          
          Object.keys(gamePlayerCards).forEach(playerId => {
            const playerCardData = gamePlayerCards[playerId];
            
            organizedPlayerCards[playerId] = playerCardData.map(pc => pc.card);
            organizedUsedCards[playerId] = playerCardData
              .map((pc, index) => pc.isUsed ? index : null)
              .filter(index => index !== null);
          });
          
          setPlayerCards(organizedPlayerCards);
          setUsedCards(organizedUsedCards);
          
          console.log('Cartas organizadas:', organizedPlayerCards);
          console.log('Cartas usadas:', organizedUsedCards);
          
        } catch (error) {
          console.error('Error al cargar cartas de jugadores:', error);
          
          // Fallback a cartas dummy si hay error
          const dummyCard = {
            id: 1,
            name: "Carta Ejemplo",
            power: 85,
            damage: 90,
            health: 75,
            endurance: 80,
            letterLevel: 5,
            scope: 70,
            image: "https://drive.google.com/file/d/1example/view?usp=sharing"
          };

          const initialPlayerCards = {};
          gameData.players.forEach(player => {
            initialPlayerCards[player.id] = Array(8).fill(dummyCard);
          });
          
          setPlayerCards(initialPlayerCards);
          console.log('Usando cartas dummy por error en la carga');
        }
      }
    };
    loadPlayerCards();
  }, [gameData]);

  // Timer
  useEffect(() => {
    const timer = setTimeout(() => setTimeLeft(timeLeft + 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Función para determinar el ganador de la ronda
  const determineRoundWinner = (cards) => {
    if (!cards || cards.length === 0) return null;

    let maxValue = -1;
    let winner = null;
    let isTie = false;

    // Encontrar el valor máximo
    cards.forEach(card => {
      if (card.attributeValue > maxValue) {
        maxValue = card.attributeValue;
        winner = card;
        isTie = false;
      } else if (card.attributeValue === maxValue) {
        isTie = true;
      }
    });

    return { winner: isTie ? null : winner, maxValue, isTie, allCards: cards };
  };

  // Función para procesar el final de la ronda
  const processRoundEnd = (cards) => {
    const result = determineRoundWinner(cards);
    
    console.log('Resultado de la ronda:', result);
    
    if (result.winner && !result.isTie) {
      // Actualizar puntuación del ganador
      setPlayerScores(prev => ({
        ...prev,
        [result.winner.playerId]: (prev[result.winner.playerId] || 0) + 1
      }));
      
      setRoundWinner(result.winner);
    } else {
      setRoundWinner({ isTie: true, maxValue: result.maxValue });
    }

    // Guardar historial de la ronda
    setRoundHistory(prev => [...prev, {
      round: currentRound,
      attribute: selectedAttribute,
      cards: result.allCards,
      winner: result.winner,
      isTie: result.isTie,
      maxValue: result.maxValue
    }]);

    setShowRoundResults(true);
    setGamePhase('roundResults');
  };

  // Función para comenzar la siguiente ronda
  const startNextRound = () => {
    // Verificar si algún jugador aún tiene cartas
    const playersWithCards = Object.values(playerCards).filter(cards => cards && cards.length > 0);
    
    if (playersWithCards.length > 0) {
      // Continuar con la siguiente ronda
      setCurrentRound(prev => prev + 1);
      setPlayedCards([]);
      setShowRoundResults(false);
      setRoundWinner(null);
      setGamePhase('attributeSelection');
      setCurrentPlayerIndex(0);
      setSelectedAttribute(null);
      setRoundAttributeLocked(false);
    } else {
      // No quedan cartas, el juego ha terminado
      endGame();
    }
  };

  // Función para seleccionar el atributo de la ronda
  const handleAttributeSelection = (attribute) => {
    if (!roundAttributeLocked) {
      setSelectedAttribute(attribute);
      setRoundAttributeLocked(true);
      setGamePhase('selection');
      console.log(`Atributo seleccionado para la ronda ${currentRound}: ${attribute}`);
    }
  };

  // Función para terminar el juego
  const endGame = () => {
    let maxScore = 0;
    let winners = [];

    // Encontrar la puntuación más alta
    Object.entries(playerScores).forEach(([playerId, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winners = [playerId];
      } else if (score === maxScore) {
        winners.push(playerId);
      }
    });

    // Determinar ganador(es)
    if (winners.length === 1) {
      const winnerPlayer = gameData.players.find(p => p.id.toString() === winners[0]);
      setGameWinner(winnerPlayer);
    } else {
      setGameWinner({ isTie: true, winners: winners.map(id => 
        gameData.players.find(p => p.id.toString() === id)
      )});
    }

    setShowGameEnd(true);
    setGamePhase('gameEnd');
  };

  // Funciones del juego
  const handleCardSelect = (card, cardIndex) => {
    setSelectedCard({ ...card, originalIndex: cardIndex });
    setShowCardDetail(true);
    setGamePhase('attribute');
  };

  const handleCloseCardDetail = () => {
    setShowCardDetail(false);
    setSelectedCard(null);
    setGamePhase('selection');
  };

  const handleShowExitModal = () => {
    setShowExitModal(true);
  };

  const handleCancelExit = () => {
    setShowExitModal(false);
  };

  const handleConfirmExit = () => {
    setShowExitModal(false);
    navigate('/home');
  };

  const handleConfirmCard = async () => {
    if (selectedCard && gameData?.players && selectedAttribute) {
      const currentPlayer = gameData.players[currentPlayerIndex];
      
      const newPlayedCard = {
        ...selectedCard,
        playerId: currentPlayer.id,
        playerName: currentPlayer.namePlayer,
        attribute: selectedAttribute,
        attributeValue: getAttributeValue(selectedCard, selectedAttribute)
      };
      
      setLaunchedCard(newPlayedCard);
      setShowLaunchAnimation(true);
      
      try {
        console.log('Removiendo carta del mazo:', selectedCard);
        
        setTimeout(async () => {
          const newPlayedCards = [...playedCards, newPlayedCard];
          setPlayedCards(newPlayedCards);
          
          // CAMBIO PRINCIPAL: Remover la carta del mazo en lugar de marcarla como usada
          setPlayerCards(prev => ({
            ...prev,
            [currentPlayer.id]: prev[currentPlayer.id].filter((_, index) => index !== selectedCard.originalIndex)
          }));
          
          // Verificar si todos los jugadores han jugado
          if (newPlayedCards.length === gameData.players.length) {
            // Todos han jugado, procesar final de ronda
            processRoundEnd(newPlayedCards);
          } else {
            // Continuar con el siguiente jugador
            setCurrentPlayerIndex((prev) => (prev + 1) % gameData.players.length);
            setGamePhase('selection');
          }
          
          setShowLaunchAnimation(false);
          setLaunchedCard(null);
          handleCloseCardDetail();
        }, 1500);
      } catch (error) {
        console.error('Error al procesar carta:', error);
        // Continuar con la lógica del frontend aunque falle el backend
        setTimeout(() => {
          const newPlayedCards = [...playedCards, newPlayedCard];
          setPlayedCards(newPlayedCards);
          
          // CAMBIO PRINCIPAL: Remover la carta del mazo en lugar de marcarla como usada
          setPlayerCards(prev => ({
            ...prev,
            [currentPlayer.id]: prev[currentPlayer.id].filter((_, index) => index !== selectedCard.originalIndex)
          }));
          
          if (newPlayedCards.length === gameData.players.length) {
            processRoundEnd(newPlayedCards);
          } else {
            setCurrentPlayerIndex((prev) => (prev + 1) % gameData.players.length);
            setGamePhase('selection');
          }
          
          setShowLaunchAnimation(false);
          setLaunchedCard(null);
          handleCloseCardDetail();
        }, 1500);
      }
    }
  };

  const getAttributeValue = (card, attribute) => {
    const mapping = {
      'ATAQUE': card.damage, 
      'SALUD': card.health, 
      'PODER': card.power,
      'RESISTENCIA': card.endurance, 
      'ALCANCE': card.scope
    };
    return mapping[attribute] || 0;
  };

  return {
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
  };
};