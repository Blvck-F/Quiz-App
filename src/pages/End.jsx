import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function End() {
  const pseudo = localStorage.getItem('pseudo');
  const score = localStorage.getItem('goodAnswer');
  const navigate = useNavigate();

  const handleRestart = () => {
    localStorage.removeItem('goodAnswer');
    navigate('/'); // retour à la page d’accueil
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-white/60 backdrop-blur-xl border-white border-2 px-10 py-8 rounded-xl text-center shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Bravo {pseudo} ! 🎉</h1>
        <p className="text-lg mb-6">Tu as obtenu <strong>{score}</strong> bonnes réponses sur 15.</p>
        <button
          onClick={handleRestart}
          className="bg-green-500 hover:bg-green-800 duration-500 cursor-pointer text-white font-semibold py-2 px-6 rounded-md transition"
        >
          Recommencer le quiz
        </button>
      </div>
    </div>
  );
}
