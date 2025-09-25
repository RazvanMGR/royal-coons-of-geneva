export const KITTENS: {
  id: string;
  name: string;
  sex: "Mâle" | "Femelle";
  dob: string;
  color: string;
  status: "disponible" | "réservé" | "adopté";
  price: number;
  photos: string[];
  description: string;
}[] = [
  {
    id: '1',
    name: 'Aslan des Coons Royaux',
    sex: 'Mâle',
    dob: '2024-07-15',
    color: 'Brown tabby',
    status: 'disponible',
    price: 1800,
    photos: ['/kittens/aslan/1.jpg', '/kittens/aslan/2.jpg'],
    description: 'Magnifique mâle brown tabby avec un tempérament doux et joueur. Excellent pedigree avec tests de santé clairs.'
  },
  {
    id: '2',
    name: 'Bella des Coons Royaux',
    sex: 'Femelle',
    dob: '2024-07-18',
    color: 'Silver tabby',
    status: 'réservé',
    price: 1600,
    photos: ['/kittens/bella/1.jpg', '/kittens/bella/2.jpg'],
    description: 'Élégante femelle silver tabby au caractère affectueux. Future excellente reproductrice potentielle.'
  },
  {
    id: '3',
    name: 'Charlie des Coons Royaux',
    sex: 'Mâle',
    dob: '2024-06-22',
    color: 'Red tabby',
    status: 'disponible',
    price: 1750,
    photos: ['/kittens/charlie/1.jpg', '/kittens/charlie/2.jpg'],
    description: 'Superbe mâle red tabby avec une ossature imposante et un caractère très sociable. Idéal famille.'
  },
  {
    id: '4',
    name: 'Diana des Coons Royaux',
    sex: 'Femelle',
    dob: '2024-06-20',
    color: 'Blue cream',
    status: 'adopté',
    price: 1650,
    photos: ['/kittens/diana/1.jpg', '/kittens/diana/2.jpg'],
    description: 'Magnifique femelle blue cream au tempérament équilibré. Adoptée par une famille aimante.'
  },
  {
    id: '5',
    name: 'Étoile des Coons Royaux',
    sex: 'Femelle',
    dob: '2024-08-10',
    color: 'Black silver',
    status: 'disponible',
    price: 1700,
    photos: ['/kittens/etoile/1.jpg', '/kittens/etoile/2.jpg'],
    description: 'Jeune femelle black silver prometteuse avec un excellent potentiel. Très câline et intelligente.'
  },
  {
    id: '6',
    name: 'Felix des Coons Royaux',
    sex: 'Mâle',
    dob: '2024-08-12',
    color: 'Blue tabby',
    status: 'disponible',
    price: 1800,
    photos: ['/kittens/felix/1.jpg', '/kittens/felix/2.jpg'],
    description: 'Beau mâle blue tabby avec une structure excellente. Très prometteur pour l\'exposition.'
  },
  {
    id: '7',
    name: 'Grace des Coons Royaux',
    sex: 'Femelle',
    dob: '2024-05-15',
    color: 'Tortie',
    status: 'réservé',
    price: 1650,
    photos: ['/kittens/grace/1.jpg', '/kittens/grace/2.jpg'],
    description: 'Femelle tortie au caractère exceptionnel. Réservée par des éleveurs expérimentés.'
  },
  {
    id: '8',
    name: 'Hugo des Coons Royaux',
    sex: 'Mâle',
    dob: '2024-05-12',
    color: 'Black',
    status: 'adopté',
    price: 1750,
    photos: ['/kittens/hugo/1.jpg', '/kittens/hugo/2.jpg'],
    description: 'Superbe mâle black avec un tempérament parfait. Maintenant heureux dans sa nouvelle famille.'
  }
];

// Utility functions
export const getAvailableKittens = () => KITTENS.filter(k => k.status === 'disponible');
export const getKittensByStatus = (status: "disponible" | "réservé" | "adopté") => KITTENS.filter(k => k.status === status);
export const getRecentKittens = (limit: number = 6) => 
  [...KITTENS].sort((a, b) => new Date(b.dob).getTime() - new Date(a.dob).getTime()).slice(0, limit);