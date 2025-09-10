import React, { useState, useEffect } from 'react';
import Questions from '../assets/questions.png';
import list from '../data/liste.json';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [goodAnswer, setGoodAnswer] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const navigate = useNavigate();

  const question = list[currentQuestion];
  const quizNumber = list.length;

  // TIMER: Compte à rebours
  useEffect(() => {
    if (isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsAnswered(true); // bloquer les réponses
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestion, isAnswered]);

  // Reset timer à chaque question
  useEffect(() => {
    setTimeLeft(15);
  }, [currentQuestion]);

  const handleAnswer = (choice) => {
    if (isAnswered) return;

    setSelectedAnswer(choice);
    setIsAnswered(true);

    if (choice === question.answer) {
      setGoodAnswer(prev => prev + 1);
    }
  };

  const handleNext = () => {
    const isLastQuestion = currentQuestion === quizNumber - 1;

    if (isLastQuestion) {
      localStorage.setItem('goodAnswer', goodAnswer);
      navigate('/end');
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  };

  // Couleur du timer
  const timerColor = timeLeft <= 5 ? 'text-red-500 border-red-500' : 'text-green-500 border-green-500';

  return (
    <div className="flex flex-col justify-center items-center text-align h-screen">
      <div className="flex flex-col justify-center items-center border-2 border-white px-4 py-6 rounded-2xl bg-white/50 min-w-[350px]">
        
        {/* Header */}
        <div className="flex justify-between items-center w-full px-2 mb-4">
          {/* Timer circulaire */}
          <div className={`w-10 h-10 border-4 rounded-full flex items-center justify-center font-bold ${timerColor}`}>
            {timeLeft}s
          </div>

          <img className="w-10 h-10" src={Questions} alt="Quiz" />

          {/* Progress */}
          <p>{currentQuestion + 1}/{quizNumber}</p>
        </div>

        {/* Question */}
        <div className="my-5 text-center max-w-[350px]">
          <p className="text-lg font-semibold">{question.question}</p>
        </div>

        {/* Réponses */}
        <div className="my-5 w-full">
          {question.choices.map((choice, index) => {
            let buttonStyle = 'border-white';

            if (isAnswered) {
              if (choice === question.answer) {
                buttonStyle = 'bg-green-500 text-white border-green-500';
              } else if (choice === selectedAnswer) {
                buttonStyle = 'bg-red-500 text-white border-red-500';
              } else {
                buttonStyle = 'opacity-50';
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(choice)}
                disabled={isAnswered}
                className={`block w-full text-center border rounded-md px-6 py-2 mb-2 cursor-pointer duration-500 ${buttonStyle}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {/* Bouton Suivant */}
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="mt-4 bg-green-500 cursor-pointer text-white px-4 py-2 rounded-md hover:bg-green-800 disabled:opacity-50 duration-300"
        >
          Suivant
        </button>
      </div>
    </div>
  );
}