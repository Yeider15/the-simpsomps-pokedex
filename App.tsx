
import React, { useState } from 'react';
import { CHARACTERS } from './constants';
import { CharacterExtended } from './constants';
import PokemonModal from './components/PokemonModal';

const App: React.FC = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterExtended | null>(null);

  return (
    <div className="min-h-screen py-10 px-4 pb-20">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-16 text-center">
        <div className="inline-block bg-[#FFD90F] p-6 simpson-border rotate-[-1deg] transform transition-transform hover:rotate-[1deg] cursor-default">
          <h1 className="text-5xl md:text-8xl font-springfield text-black uppercase drop-shadow-[6px_6px_0px_#fff] leading-none">
            Springfield Pokédex
          </h1>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-0.5 w-12 bg-black"></span>
            <p className="text-lg md:text-xl font-bold uppercase tracking-tighter italic">
              Propiedad del Sector 7-G
            </p>
            <span className="h-0.5 w-12 bg-black"></span>
          </div>
        </div>
      </header>

      {/* Grid */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10">
        {CHARACTERS.map((char) => (
          <button 
            key={char.id}
            onClick={() => setSelectedCharacter(char)}
            className="simpson-card group text-left bg-white simpson-border p-5 flex flex-col items-center transition-all active:scale-95"
          >
            <div className="w-full aspect-square bg-[#71C5EE] simpson-border-sm overflow-hidden mb-5 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
              
              <img 
                src={char.imageUrl} 
                alt={char.name} 
                className="w-4/5 h-4/5 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 drop-shadow-[5px_5px_0px_rgba(0,0,0,0.2)]"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://static.wikia.nocookie.net/simpsons/images/7/7c/Logo_The_Simpsons.png';
                }}
              />
            </div>
            
            <h3 className="text-2xl font-springfield text-center uppercase mb-2 leading-none w-full border-b-2 border-black pb-2">
              {char.name}
            </h3>
            
            <div className="w-full bg-black text-yellow-400 py-2 font-bold text-center text-[10px] uppercase tracking-widest group-hover:bg-yellow-400 group-hover:text-black transition-colors simpson-border-sm">
              Ver Expediente
            </div>
          </button>
        ))}
      </main>

      {/* Modal Overlay */}
      {selectedCharacter && (
        <PokemonModal 
          character={selectedCharacter} 
          onClose={() => setSelectedCharacter(null)} 
        />
      )}

      {/* Footer Decoration */}
      <footer className="mt-32 text-center">
        <div className="inline-block bg-white/50 backdrop-blur-sm p-4 simpson-border-sm font-bold text-sm uppercase">
          <p>Gestionado por: <span className="text-blue-700">Waylon Smithers</span></p>
          <p className="text-[10px] opacity-60 mt-1">No lo olvide: Usted está aquí para siempre</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
