
import { Character } from './types';

export interface CharacterExtended extends Character {
  animation: string;
  catchphrase: string;
}

export const CHARACTERS: (CharacterExtended)[] = [
  {
    id: 'homer',
    name: 'Homer Simpson',
    pokemonId: 143,
    description: 'Experto en el "Ataque-Sofá". Conocido por su alta resistencia y un metabolismo legendario para las rosquillas.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/b/bd/Homer_Simpson.png',
    animation: 'animate-bounce',
    catchphrase: "¡D'oh! ¡Mosquis!"
  },
  {
    id: 'bart',
    name: 'Bart Simpson',
    pokemonId: 25,
    description: 'Pequeño, ágil y extremadamente molesto para las figuras de autoridad. Especialista en tácticas de skate.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/6/65/Bart_Simpson.png',
    animation: 'hover:rotate-12 transition-transform duration-300',
    catchphrase: "¡Ay, caramba! ¡Multiplícate por cero!"
  },
  {
    id: 'lisa',
    name: 'Lisa Simpson',
    pokemonId: 65,
    description: 'Posee una inteligencia de nivel psíquico. Usa su saxofón para confundir a los oponentes con jazz.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/e/ec/Lisa_Simpson.png',
    animation: 'animate-pulse',
    catchphrase: "¡Si alguien me necesita, estaré en mi habitación!"
  },
  {
    id: 'marge',
    name: 'Marge Simpson',
    pokemonId: 182,
    description: 'El pilar del equipo. Su cabello azul proporciona una excelente visibilidad en terrenos elevados.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/0/0b/Marge_Simpson.png',
    animation: 'scale-110',
    catchphrase: "¡Humm... no sé yo si esto es buena idea!"
  },
  {
    id: 'burns',
    name: 'Sr. Burns',
    pokemonId: 52,
    description: 'Ama el dinero, odia todo lo demás. Puede soltar a \"Los Perros\" si tocas su colección de monedas.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/a/a7/Montgomery_Burns.png',
    animation: 'skew-x-12',
    catchphrase: "Excelente... ¡Suelte a los perros, Smithers!"
  },
  {
    id: 'krusty',
    name: 'Krusty el Payaso',
    pokemonId: 122,
    description: 'Un animador cínico con trucos cuestionables. Su especialidad es el \"Marketing Agresivo\".',
    color: '#FFD90F',
    imageUrl: 'https://w7.pngwing.com/pngs/10/184/png-transparent-krusty-the-clown-plush-stuffed-animals-cuddly-toys-united-labels-clown-game-springfield-baby-toys.png',
    animation: 'animate-wiggle',
    catchphrase: "¡Hey, hey! ¡Bienvenidos al show de Krusty!"
  },
  {
    id: 'ned',
    name: 'Ned Flanders',
    pokemonId: 225,
    description: 'Siempre generoso y amigable. Su ataque especial es el \"Hola-holita\" que aturde al rival.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/8/84/Ned_Flanders.png',
    animation: 'scale-95',
    catchphrase: "¡Hola-holita, vecinito!"
  },
  {
    id: 'milhouse',
    name: 'Milhouse',
    pokemonId: 10,
    description: 'No es un Pokémon, pero sus cejas son legendarias. Siempre esperando a que \"todo salga Milhouse\".',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/1/11/Milhouse_Van_Houten.png',
    animation: 'translate-y-2',
    catchphrase: "¡Mis gafas! ¡No veo nada sin mis gafas!"
  },
  {
    id: 'maggie',
    name: 'Maggie Simpson',
    pokemonId: 447,
    description: 'Pequeña pero letal. Maneja el chupete y las armas de fuego con una destreza sorprendente.',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/9/9d/Maggie_Simpson.png',
    animation: 'animate-ping opacity-75',
    catchphrase: "(Sonido de chupete) ¡Chup-chup!"
  },
  {
    id: 'apu',
    name: 'Apu',
    pokemonId: 441,
    description: 'Trabaja 24/7 sin descanso. Su ataque principal es el \"Vuelva usted mañana\".',
    color: '#FFD90F',
    imageUrl: 'https://static.wikia.nocookie.net/simpsons/images/7/7d/Apu_Nahasapeemapetilon.png',
    animation: 'rotate-3',
    catchphrase: "¡Gracias, vuelva prontos!"
  }
];
