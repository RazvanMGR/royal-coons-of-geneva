import { createClient } from '@sanity/client';
import { SanityImage } from '@/types/sanity';

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '0cqim9xd',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'royalcoondofgeneva',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2022-06-01',
  useCdn: import.meta.env.VITE_SANITY_USE_CDN === 'true' || false,
  token: import.meta.env.VITE_SANITY_TOKEN || 'skoe5xlQApowmlUyYYGhxk6uuhTWlH37WfCxpBQ75mQJBl61oTUBninQ6KzHbyAsAu2MDcGixN9UaBnQY',
});

export const urlFor = (source: SanityImage) => {
  if (!source?.asset?._ref) return '';
  
  const imageRef = source.asset._ref;
  const [fileId, dimensions, format] = imageRef.split('-');
  const [width, height] = dimensions.split('x');
  
  return `https://cdn.sanity.io/images/0cqim9xd/royalcoondofgeneva/${fileId}-${dimensions}.${format}`;
};

export const urlForWithTransform = (source: SanityImage, options: {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpg' | 'png';
} = {}) => {
  if (!source?.asset?._ref) return '';
  
  const imageRef = source.asset._ref;
  const parts = imageRef.split('-');
  const fileId = parts.slice(0, -2).join('-');
  
  let url = `https://cdn.sanity.io/images/0cqim9xd/royalcoondofgeneva/${fileId}`;
  
  if (options.width || options.height) {
    const width = options.width || 'auto';
    const height = options.height || 'auto';
    url += `-${width}x${height}`;
  }
  
  if (options.format) {
    url += `.${options.format}`;
  }
  
  if (options.quality) {
    url += `?q=${options.quality}`;
  }
  
  return url;
};

export const getImageUrl = (source: any, options: {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'webp' | 'jpg' | 'png';
} = {}) => {
  if (source?.imageType === 'drive' && source?.imageUrl) {
    return source.imageUrl;
  }
  
  if (source?.asset?.url) {
    let url = source.asset.url;
    
    if (options.width || options.height) {
      const width = options.width || 'auto';
      const height = options.height || 'auto';
      url += `-${width}x${height}`;
    }
    
    if (options.format) {
      url += `.${options.format}`;
    }
    
    if (options.quality) {
      url += `?q=${options.quality}`;
    }
    
    return url;
  }
  
  if (source?.asset?._ref) {
    return urlForWithTransform(source, options);
  }
  
  if (source?.image?.asset?.url) {
    let url = source.image.asset.url;
    
    if (options.width || options.height) {
      const width = options.width || 'auto';
      const height = options.height || 'auto';
      url += `-${width}x${height}`;
    }
    
    if (options.format) {
      url += `.${options.format}`;
    }
    
    if (options.quality) {
      url += `?q=${options.quality}`;
    }
    
    return url;
  }
  
  if (source?.image?.asset?._ref) {
    return urlForWithTransform(source.image, options);
  }
  
  if (source?.imageUrl) {
    return source.imageUrl;
  }
  
  return '';
};

export const getImageAlt = (source: SanityImage | any): string => {
  if (source?.alt) return source.alt;
  if (source?.imageAlt) return source.imageAlt;
  if (source?.name) return source.name;
  if (source?.title) return source.title;
  if (source?.nom) return source.nom;
  return 'Image';
};

export const queries = {
  getKittens: `*[_type == "kitten"] | order(createdAt desc) {
    _id,
    name,
    sex,
    birthDate,
    color,
    status,
    price,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    description,
    parents,
    litter,
    createdAt,
    updatedAt
  }`,
  
  getAvailableKittens: `*[_type == "kitten" && status == "disponible"] | order(createdAt desc) {
    _id,
    name,
    sex,
    birthDate,
    color,
    price,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    description,
    parents,
    litter,
    createdAt,
    updatedAt
  }`,
  
  getKittenById: `*[_type == "kitten" && _id == $id][0] {
    _id,
    name,
    sex,
    birthDate,
    color,
    status,
    price,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    description,
    parents,
    litter,
    createdAt,
    updatedAt
  }`,
  
  getFemelles: `*[_type == "femelle"] | order(createdAt desc) {
    _id,
    nom,
    couleur,
    dateNaissance,
    description,
    tests,
    pedigree,
    achievements,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    portees,
    createdAt,
    updatedAt
  }`,
  
  getFemelleById: `*[_type == "femelle" && _id == $id][0] {
    _id,
    nom,
    couleur,
    dateNaissance,
    description,
    tests,
    pedigree,
    achievements,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    portees,
    createdAt,
    updatedAt
  }`,
  
  getMales: `*[_type == "male"] | order(createdAt desc) {
    _id,
    nom,
    couleur,
    dateNaissance,
    description,
    tests,
    pedigree,
    achievements,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    portees,
    createdAt,
    updatedAt
  }`,
  
  getMaleById: `*[_type == "male" && _id == $id][0] {
    _id,
    nom,
    couleur,
    dateNaissance,
    description,
    tests,
    pedigree,
    achievements,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    portees,
    createdAt,
    updatedAt
  }`,
  
  getLitters: `*[_type == "litter"] | order(createdAt desc) {
    _id,
    name,
    birthDate,
    parents,
    kittens,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    description,
    status,
    createdAt,
    updatedAt
  }`,
  
  getLitterById: `*[_type == "litter" && _id == $id][0] {
    _id,
    name,
    birthDate,
    parents,
    kittens,
    photos[] {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    description,
    status,
    createdAt,
    updatedAt
  }`,
  
  getActualites: `*[_type == "actualites"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    content,
    excerpt,
    featuredImage {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    publishedAt,
    author,
    tags,
    createdAt,
    updatedAt
  }`,
  
  getActualiteBySlug: `*[_type == "actualites" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    content,
    excerpt,
    featuredImage {
      _key,
      _type,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    publishedAt,
    author,
    tags,
    createdAt,
    updatedAt
  }`,
  
  getAbout: `*[_type == "about"][0] {
    _id,
    title,
    subtitle,
    sections[] {
      _key,
      title,
      content,
      imageType,
      image {
        _key,
        _type,
        asset-> {
          _id,
          _ref,
          url,
          metadata
        },
        alt
      },
      imageUrl,
      imageAlt
    },
    values[] {
      _key,
      title,
      description,
      icon
    },
    stats[] {
      _key,
      label,
      value,
      icon
    },
    createdAt,
    updatedAt
  }`,
  
  getSiteSettings: `*[_type == "siteSettings"][0] {
    _id,
    siteName,
    siteDescription,
    logo,
    contactEmail,
    contactPhone,
    address,
    socialMedia,
    seoTitle,
    seoDescription,
    seoImage,
    createdAt,
    updatedAt
  }`
};

export const api = {
  async getKittens() {
    return await sanityClient.fetch(queries.getKittens);
  },
  
  async getAvailableKittens() {
    return await sanityClient.fetch(queries.getAvailableKittens);
  },
  
  async getKittenById(id: string) {
    return await sanityClient.fetch(queries.getKittenById, { id });
  },
  
  async getFemelles() {
    return await sanityClient.fetch(queries.getFemelles);
  },
  
  async getFemelleById(id: string) {
    return await sanityClient.fetch(queries.getFemelleById, { id });
  },
  
  async getMales() {
    return await sanityClient.fetch(queries.getMales);
  },
  
  async getMaleById(id: string) {
    return await sanityClient.fetch(queries.getMaleById, { id });
  },
  
  async getLitters() {
    return await sanityClient.fetch(queries.getLitters);
  },
  
  async getLitterById(id: string) {
    return await sanityClient.fetch(queries.getLitterById, { id });
  },
  
  async getActualites() {
    return await sanityClient.fetch(queries.getActualites);
  },
  
  async getActualiteBySlug(slug: string) {
    return await sanityClient.fetch(queries.getActualiteBySlug, { slug });
  },
  
  async getAbout() {
    return await sanityClient.fetch(queries.getAbout);
  },
  
  async getSiteSettings() {
    return await sanityClient.fetch(queries.getSiteSettings);
  }
};
