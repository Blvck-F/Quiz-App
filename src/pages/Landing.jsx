import React, { useState } from 'react';
import Fire from '../assets/flamme.png';
import Modal from '../components/Modal';

export default function Landing() {
  const [modal, showModal] = useState(false);

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center gap-5">
      {/* Header */}
      <div className="flex items-center justify-center gap-2">
        <img className="w-10 h-10" src={Fire} alt="Fire" />
        <p className="text-2xl font-bold text-white">Ultimate Quiz</p>
      </div>

      {/* Bouton pour ouvrir le modal */}
      <button
        onClick={() => showModal(true)}
        className="bg-white/60 font-bold hover:scale-110 duration-300 border border-white shadow-2xl cursor-pointer text-black backdrop-blur-2xl py-2 px-6 rounded-xl"
      >
        Commencer
      </button>

      {/* Si modal est ouvert, afficher overlay + modal */}
      {modal && (
        <>
          {/* Modal */}
          <Modal onClose={() => showModal(false)} />
        </>
      )}
    </div>
  );
}
