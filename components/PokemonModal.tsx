
import React, { useEffect, useState } from 'react';
import { PokemonData } from '../types';
import { CharacterExtended } from '../constants';

interface PokemonModalProps {
  character: CharacterExtended;
  onClose: () => void;
}

const STAT_LABELS: Record<string, { label: string; meaning: string }> = {
  hp: { label: 'SALUD', meaning: 'Resistencia a turnos dobles en la Planta' },
  attack: { label: 'DAÑO', meaning: 'Poder de un "¡D\'oh!" bien dado' },
  defense: { label: 'DEFENSA', meaning: 'Aguante ante las bromas pesadas' },
  'special-attack': { label: 'INTELECTO', meaning: 'Habilidad mental o con el saxo' },
  'special-defense': { label: 'TEMPLE', meaning: 'Paciencia infinita con el abuelo' },
  speed: { label: 'VELOCIDAD', meaning: 'Carrera rápida hacia la Taberna de Moe' }
};

const PokemonModal: React.FC<PokemonModalProps> = ({ character, onClose }) => {
  const [pokemon, setPokemon] = useState<PokemonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${character.pokemonId}`);
        if (!res.ok) throw new Error('Error al cargar');
        const data = await res.json();
        setPokemon(data);
        setError(false);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPokemon();
  }, [character]);

  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white p-8 simpson-border max-w-sm text-center">
          <img 
            src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHp1eHptNXRqZ2p0NXByNnd4ZnhzZTVwZ2Y3YXZkZnhzZTVwZ2Y3YXZkZnhzJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/cO39srN2EUIRaVtgVQ/giphy.gif" 
            alt="Nelson" 
            className="w-48 mx-auto mb-4 border-4 border-black" 
          />
          <h2 className="text-3xl font-springfield mb-2 italic">¡HA-HA!</h2>
          <p className="text-xl font-bold mb-4">Error de conexión (Nelson se rió de tu Wi-Fi)</p>
          <button 
            onClick={onClose}
            className="bg-[#FFD90F] px-6 py-2 simpson-border-sm font-bold uppercase hover:bg-yellow-400 transition-colors"
          >
            Volver al Kwik-E-Mart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl simpson-border relative overflow-hidden flex flex-col md:flex-row max-h-[95vh] overflow-y-auto md:overflow-hidden">
        {/* Botón de cierre */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-red-500 w-12 h-12 simpson-border-sm flex items-center justify-center text-white font-bold text-3xl hover:scale-110 transition-transform"
        >
          &times;
        </button>

        {loading ? (
          <div className="w-full h-96 flex flex-col items-center justify-center p-12">
            <div className="w-32 h-32 relative donut-spin">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="40" fill="#f09ac2" stroke="#000" strokeWidth="3" />
                <circle cx="50" cy="50" r="15" fill="#fff" stroke="#000" strokeWidth="3" />
                <circle cx="35" cy="30" r="3" fill="#fff" />
                <circle cx="65" cy="35" r="3" fill="#5adbb5" />
                <circle cx="45" cy="70" r="3" fill="#f5d142" />
                <circle cx="70" cy="60" r="3" fill="#71c5ee" />
              </svg>
            </div>
            <p className="mt-4 font-springfield text-3xl animate-pulse text-black uppercase">Obteniendo expediente...</p>
          </div>
        ) : (
          pokemon && (
            <>
              {/* Izquierda: Imagen y Frase */}
              <div className="bg-[#71C5EE] p-8 flex flex-col items-center justify-center md:w-5/12 border-b-4 md:border-b-0 md:border-r-4 border-black min-h-[350px]">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl scale-150"></div>
                  <img 
                    src={character.imageUrl} 
                    alt={character.name}
                    className={`w-56 h-56 md:w-72 md:h-72 object-contain relative z-10 drop-shadow-[12px_12px_0px_#000] ${character.animation}`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://static.wikia.nocookie.net/simpsons/images/7/7c/Logo_The_Simpsons.png';
                    }}
                  />
                </div>
                <div className="bg-white simpson-border-sm p-3 rotate-[-2deg] mb-4 text-center w-full">
                  <p className="text-xl font-springfield text-black uppercase leading-tight">
                    "{character.catchphrase}"
                  </p>
                </div>
                <h2 className="text-5xl font-springfield uppercase italic tracking-wider text-white drop-shadow-[4px_4px_0px_#000] text-center leading-none">
                  {character.name}
                </h2>
              </div>

              {/* Derecha: Estadísticas Detalladas */}
              <div className="p-8 md:w-7/12 flex flex-col bg-white overflow-y-auto">
                <div className="mb-6 p-4 bg-yellow-50 border-2 border-dashed border-yellow-400">
                  <p className="italic font-bold text-gray-800 leading-tight text-xl md:text-2xl">
                    {character.description}
                  </p>
                </div>

                <div className="space-y-6 flex-grow">
                  <h3 className="text-3xl font-springfield flex items-center mb-4">
                    <span className="bg-[#FFD90F] px-4 py-1 mr-3 simpson-border-sm">EXPEDIENTE TÉCNICO</span>
                  </h3>
                  
                  {pokemon.stats.map(s => {
                    const info = STAT_LABELS[s.stat.name] || { label: s.stat.name, meaning: 'Poder general' };
                    return (
                      <div key={s.stat.name} className="flex flex-col gap-1">
                        <div className="flex justify-between items-end">
                          <div className="flex flex-col">
                            <span className="text-black font-black text-lg leading-none uppercase">{info.label}</span>
                            <span className="text-gray-500 font-bold text-xs uppercase opacity-70">{info.meaning}</span>
                          </div>
                          <span className="bg-black text-yellow-400 font-springfield text-2xl px-3 py-0.5 simpson-border-sm leading-none">
                            {s.base_stat}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 simpson-border-sm h-8 relative flex items-center overflow-hidden">
                          <div 
                            className="bg-[#FFD90F] h-full transition-all duration-1000 ease-out border-r-4 border-black"
                            style={{ width: `${Math.min(100, (s.base_stat / 200) * 100)}%` }}
                          ></div>
                          <div className="absolute inset-0 flex items-center px-3 pointer-events-none">
                            <span className="text-black font-black text-sm uppercase drop-shadow-[1px_1px_0px_#fff]">
                              NIVEL: {s.base_stat}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between border-t-4 border-black pt-5">
                  <div className="flex gap-2">
                    {pokemon.types.map(t => (
                      <span key={t.type.name} className="bg-blue-600 text-white px-4 py-1 text-sm font-black uppercase border-4 border-black shadow-[3px_3px_0px_#000] rotate-[-3deg]">
                        {t.type.name}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black uppercase opacity-40">ADN POKÉMON</span>
                    <span className="text-lg font-springfield leading-none uppercase">{pokemon.name}</span>
                  </div>
                </div>
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default PokemonModal;
