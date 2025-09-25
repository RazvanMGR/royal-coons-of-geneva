export const BREEDERS: {
  id: string;
  name: string;
  sex: "Mâle" | "Femelle";
  color: string;
  tests: {
    HCM: boolean;
    PKD: boolean;
  };
  photos: string[];
  description: string;
  group: "Queen" | "King";
}[] = [
  {
    id: 'queen-1',
    name: 'Arabella Royal Genesis',
    sex: 'Femelle',
    color: 'Brown tabby',
    tests: {
      HCM: true,
      PKD: true
    },
    photos: ['/cats/arabella/1.jpg', '/cats/arabella/2.jpg', '/cats/arabella/3.jpg'],
    description: 'Magnifique femelle brown tabby, championne internationale avec un tempérament exceptionnel. Mère de nombreux champions.',
    group: 'Queen'
  },
  {
    id: 'queen-2',
    name: 'Serenity Royal Lines',
    sex: 'Femelle',
    color: 'Silver tabby',
    tests: {
      HCM: true,
      PKD: true
    },
    photos: ['/cats/serenity/1.jpg', '/cats/serenity/2.jpg', '/cats/serenity/3.jpg'],
    description: 'Élégante femelle silver tabby avec une structure parfaite et un caractère doux. Lignée européenne prestigieuse.',
    group: 'Queen'
  },
  {
    id: 'king-1',
    name: 'Majestic Thunder Royal',
    sex: 'Mâle',
    color: 'Red tabby',
    tests: {
      HCM: true,
      PKD: true
    },
    photos: ['/cats/thunder/1.jpg', '/cats/thunder/2.jpg', '/cats/thunder/3.jpg'],
    description: 'Imposant mâle red tabby, Grand Champion International avec une ossature exceptionnelle et un tempérament parfait.',
    group: 'King'
  },
  {
    id: 'king-2',
    name: 'Nobleman des Highlands',
    sex: 'Mâle',
    color: 'Black silver',
    tests: {
      HCM: true,
      PKD: true
    },
    photos: ['/cats/nobleman/1.jpg', '/cats/nobleman/2.jpg', '/cats/nobleman/3.jpg'],
    description: 'Élégant mâle black silver importé d\'Écosse. Pedigree exceptionnel avec de nombreux champions en lignée.',
    group: 'King'
  }
];

// Utility functions
export const getQueens = () => BREEDERS.filter(cat => cat.group === 'Queen');
export const getKings = () => BREEDERS.filter(cat => cat.group === 'King');
export const getBreedersByGroup = (group: "Queen" | "King") => BREEDERS.filter(cat => cat.group === group);