// Types pour Sanity CMS
export interface SanityImage {
  _key?: string;
  _type: 'image';
  asset: {
    _ref?: string;
    _type: 'reference';
    _id?: string;
    url?: string;
    metadata?: any;
  };
  alt?: string;
  caption?: string;
}

export interface SanitySlug {
  _type: 'slug';
  current: string;
}

// Types pour les femelles
export interface Femelle {
  _id: string;
  _type: 'femelle';
  nom: string;
  couleur: string;
  dateNaissance: string;
  description: string;
  tests: {
    HCM: boolean;
    PKD: boolean;
    SMA: boolean;
  };
  pedigree?: string;
  achievements?: string[];
  photos: SanityImage[];
  portees?: string[]; // IDs des portées
  createdAt: string;
  updatedAt: string;
}

// Types pour les mâles
export interface Male {
  _id: string;
  _type: 'male';
  nom: string;
  couleur: string;
  dateNaissance: string;
  description: string;
  tests: {
    HCM: boolean;
    PKD: boolean;
    SMA: boolean;
  };
  pedigree?: string;
  achievements?: string[];
  photos: SanityImage[];
  portees?: string[]; // IDs des portées
  createdAt: string;
  updatedAt: string;
}

// Types pour les chatons
export interface Kitten {
  _id: string;
  _type: 'kitten';
  name: string;
  sex: 'Mâle' | 'Femelle';
  birthDate: string;
  color: string;
  status: 'disponible' | 'réservé' | 'adopté';
  price: number;
  photos: SanityImage[];
  description: string;
  parents?: {
    mother: string; // ID de la mère
    father: string; // ID du père
  };
  litter?: string; // ID de la portée
  createdAt: string;
  updatedAt: string;
}

// Types pour les portées
export interface Litter {
  _id: string;
  _type: 'litter';
  name: string;
  birthDate: string;
  parents: {
    mother: string; // ID de la mère
    father: string; // ID du père
  };
  kittens: string[]; // IDs des chatons
  photos: SanityImage[];
  description: string;
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}


// Types pour les actualités
export interface Actualites {
  _id: string;
  _type: 'actualites';
  title: string;
  slug: SanitySlug;
  content: any; // Portable Text
  excerpt?: string;
  featuredImage?: SanityImage;
  publishedAt: string;
  author?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}


// Types pour les paramètres du site
export interface SiteSettings {
  _id: 'siteSettings';
  _type: 'siteSettings';
  siteName: string;
  siteDescription: string;
  logo: SanityImage;
  contactEmail: string;
  contactPhone?: string;
  address?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImage;
  createdAt: string;
  updatedAt: string;
}

// Types pour les requêtes API
export interface SanityQueryResult<T> {
  data: T[];
  total: number;
}

// Types pour les filtres
export interface KittenFilters {
  status?: 'disponible' | 'réservé' | 'adopté';
  sex?: 'Mâle' | 'Femelle';
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  birthDateFrom?: string;
  birthDateTo?: string;
}

export interface BreederFilters {
  group?: 'Queen' | 'King';
  sex?: 'Mâle' | 'Femelle';
  color?: string;
}

// Types pour la section À propos
export interface AboutSection {
  _id: string;
  _type: 'about';
  title: string;
  subtitle: string;
  sections: AboutSectionItem[];
  values?: AboutValue[];
  stats?: AboutStat[];
  createdAt: string;
  updatedAt: string;
}

export interface AboutSectionItem {
  _key: string;
  title: string;
  content: string;
  imageType: 'upload' | 'drive';
  image?: SanityImage;
  imageUrl?: string;
  imageAlt?: string;
}

export interface AboutValue {
  _key: string;
  title: string;
  description: string;
  icon: string;
}

export interface AboutStat {
  _key: string;
  label: string;
  value: string;
  icon: string;
}
