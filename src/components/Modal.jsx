import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Modal({ onClose }) {
    const [pseudo, setPseudo] = useState('')
    const navigate = useNavigate()
    
    const handleConfirm = () =>{
        if(pseudo.trim() !== ''){
            localStorage.setItem('pseudo', pseudo);
            navigate('/home')
        }
    }

  return (
    <div className="fixed inset-0 z-20 flex justify-center items-center">
        {/* Overlay */}
        <div onClick={onClose} className="fixed inset-0 z-5 bg-black/50 bg-opacity-50"/>
      <div className="bg-white rounded-xl p-6 z-10 shadow-lg w-96 relative">
        {/* Bouton de fermeture */}
        <i onClick={onClose} className="text-red-500 font-bold cursor-pointer absolute top-2 right-2 text-xl ri-close-line"></i>

        {/* Contenu du modal */}
        <div className='flex flex-col justify-center items-center'>
            <h2 className="text-xl font-bold mb-4">Bienvenue dans le Quiz !</h2>
            <input value={pseudo} type="text" className="border border-gray-300 rounded-md p-2 w-full" placeholder="Entrez votre Pseudo" onChange={(e) => setPseudo(e.target.value)} />
            <button
                onClick={handleConfirm}
                disabled={pseudo.trim() === ''}
                className={`mt-5 text-white font-bold py-2 px-4 rounded-md duration-300 ${
                    pseudo.trim() === ''
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-green-500 cursor-pointer hover:bg-green-700'
                }`}
            >
                Confirmer
            </button>
        </div>
      </div>
    </div>
  );
}
