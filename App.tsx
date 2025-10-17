import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createFlaquitoChatSession } from './services/geminiService';
import { SpinnerIcon, PhoneIcon } from './components/icons';
import { GirlfriendIllustration, BoyfriendIllustration } from './components/cartoons';
import type { Chat } from '@google/genai';

type GameState = 'calling' | 'rageQuit' | 'beceTakesOver';

const SpeechBubble: React.FC<{ text: string; sender: 'user' | 'model' }> = ({ text, sender }) => {
    const isUser = sender === 'user';
    return (
      <div className={`speech-bubble ${isUser ? 'speech-bubble-user' : 'speech-bubble-model'} shadow-2xl w-48`}>
        <p className="text-sm">{text}</p>
      </div>
    );
};

const GirlfriendPanel: React.FC<{ lastMessage: string | null }> = ({ lastMessage }) => (
  <div className="relative h-full w-full overflow-hidden bg-pink-900 flex justify-center items-center">
    <GirlfriendIllustration className="w-full h-full animate-gentle-pulse" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
    <div className="absolute top-[45%] right-8">
        {lastMessage && <SpeechBubble text={lastMessage} sender="user" />}
    </div>
  </div>
);

const BoyfriendPanel: React.FC<{ 
    lastMessage: string | null;
    gameState: GameState;
    onRageQuit: () => void;
}> = ({ lastMessage, gameState, onRageQuit }) => (
  <div className="relative h-full w-full overflow-hidden bg-purple-900 flex justify-center items-center">
    <BoyfriendIllustration className="w-full h-full animate-party-lights" gameState={gameState} />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
    <div className="absolute top-1/2 left-8 transform -translate-y-1/2 z-10">
        {lastMessage && <SpeechBubble text={lastMessage} sender="model" />}
    </div>
    {gameState === 'calling' && (
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
        <button 
          onClick={onRageQuit}
          className="bg-red-600/80 backdrop-blur-lg text-white font-bold py-2 px-4 rounded-full border-2 border-red-400 hover:bg-red-500 transition-transform hover:scale-105 shadow-lg"
        >
          El Flaquito se pudrió, se va con la garota
        </button>
      </div>
    )}
  </div>
);


const PhoneCallHeader: React.FC<{ duration: number }> = ({ duration }) => {
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    return (
        <div className="max-w-md mx-auto bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center space-x-3 py-2 px-4 border border-white/10">
            <PhoneIcon className="w-5 h-5 text-green-400" />
            <span className="font-mono text-sm tracking-wider text-green-300">Llamada en curso...</span>
            <span className="font-mono text-sm text-green-300">{formatTime(duration)}</span>
        </div>
    )
}

const initialQuestions = [
    'Hola Flaquito. ¿Así que en la "Fan Fest"?',
    'Estuve viendo unas fotos tuyas... ¿quiénes son esas chicas?',
    'Tenemos que hablar de los gastos de la tarjeta de crédito.',
];

const followupQuestions = [
    'No te creo nada. ¿Dónde está Bece?',
    'Se escuchan voces de mujeres, ¡no me mientas!',
    '¿Y ese gasto de 10 tragos en el bar "Garota de Ipanema"?',
    'Esa chica de la foto parecía muy cerca tuyo...',
    'La música está demasiado fuerte para ser una Fan Fest.',
    '¿Por qué siempre tenés una excusa para todo?',
    'Poneme a Bece al teléfono ahora mismo.',
];

const beceQuestions = [
    'Dejá de hablar pavadas y pasame con el Flaquito.',
    'Che, ¿cómo van las cryptos?',
    '¿Qué onda las olas en Brasil? ¿Surfeaste algo?',
    'No te hagas el tonto, sabés perfectamente lo que pasa.',
];

const getNewQuestions = (source: string[]) => {
    const shuffled = source.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
};

const App: React.FC = () => {
  const [lastUserMessage, setLastUserMessage] = useState<string | null>(null);
  const [lastModelMessage, setLastModelMessage] = useState<string>('¡Mi amor! ¡No sabés lo que es esta Fan Fest! ¡Una locura! ¿Todo bien?');
  const [questionOptions, setQuestionOptions] = useState<string[]>(initialQuestions);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [gameState, setGameState] = useState<GameState>('calling');
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    chatRef.current = createFlaquitoChatSession();
    const timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  const handleRageQuit = useCallback(() => {
    if (isLoading) return;
    setGameState('rageQuit');
  }, [isLoading]);
  
  const handleReturnToFlaquito = useCallback(() => {
    if (isLoading) return;
    setGameState('calling');
    setLastModelMessage('Uff, volví... El baño explotaba de gente.');
    setLastUserMessage(null);
    setQuestionOptions(getNewQuestions(followupQuestions));
  }, [isLoading]);

  useEffect(() => {
    if (gameState === 'rageQuit') {
      setIsLoading(false);
      setError(null);
      setLastUserMessage(null);
      setLastModelMessage(null);
      setQuestionOptions([]);
  
      const timer = setTimeout(() => {
        setGameState('beceTakesOver');
        setLastModelMessage('Uhh... ¿cuñada? Me pasó el teléfono y se fue...');
        setQuestionOptions(getNewQuestions(beceQuestions));
      }, 4500);
  
      return () => clearTimeout(timer);
    }
  }, [gameState]);


  const handleSendMessage = useCallback(async (question: string) => {
    if (isLoading || (gameState !== 'calling' && gameState !== 'beceTakesOver')) return;

    setLastUserMessage(question);
    setLastModelMessage(null);
    setIsLoading(true);
    setError(null);
    setQuestionOptions([]);

    try {
      if (chatRef.current) {
        const result = await chatRef.current.sendMessage({ message: question });
        setLastModelMessage(result.text);
        
        if (gameState === 'calling') {
          setQuestionOptions(getNewQuestions(followupQuestions));
        } else {
          setQuestionOptions(getNewQuestions(beceQuestions));
        }

      } else {
        throw new Error("Chat session not initialized.");
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Error del Flaquito: ${errorMessage}`);
      setLastModelMessage('Se cortó la llamada... o me cortó, el muy...');
      console.error(e);
      setQuestionOptions(getNewQuestions(followupQuestions));
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, gameState]);

  return (
    <div className="h-screen w-screen grid grid-cols-1 md:grid-cols-2 bg-gray-900 text-white font-sans overflow-hidden">
        
        <div className="relative h-full w-full">
            <GirlfriendPanel lastMessage={lastUserMessage} />
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 space-y-3">
                <PhoneCallHeader duration={callDuration} />
                <div className="max-w-md mx-auto">
                    {error && <p className="text-center text-red-400 mb-2 text-xs">{error}</p>}
                    <div className="flex flex-col items-center gap-2">
                        {questionOptions.length > 0 && gameState !== 'rageQuit' ? questionOptions.map((q, i) => (
                            <button
                                key={i}
                                onClick={() => handleSendMessage(q)}
                                disabled={isLoading}
                                className="w-full max-w-xs text-center bg-gray-800/80 backdrop-blur-lg border border-gray-600 rounded-full p-2 text-sm text-white hover:bg-rose-500 hover:border-rose-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-800/80"
                            >
                                {q}
                            </button>
                        )) : (
                            <div className="flex justify-center items-center space-x-3 p-2">
                                {gameState === 'rageQuit' ? 
                                    <span className="text-sm">...</span> :
                                    <>
                                        <SpinnerIcon className="w-5 h-5 animate-spin" />
                                        <span className="text-sm">El Flaquito está inventando una excusa...</span>
                                    </>
                                }
                            </div>
                        )}

                        {gameState === 'beceTakesOver' && !isLoading && (
                            <button
                                onClick={handleReturnToFlaquito}
                                className="mt-2 w-full max-w-xs text-center bg-blue-800/80 backdrop-blur-lg border border-blue-600 rounded-full p-2 text-sm text-white hover:bg-blue-700 hover:border-blue-500 transition-all"
                            >
                                El Flaquito ya se mandó las suyas, vuelve al teléfono
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>

        <BoyfriendPanel 
          lastMessage={isLoading ? '...' : lastModelMessage}
          gameState={gameState}
          onRageQuit={handleRageQuit}
        />

    </div>
  );
};

export default App;