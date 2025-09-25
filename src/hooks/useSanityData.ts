import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/sanity';
import { Kitten, Femelle, Male, Litter, Actualites, SiteSettings, AboutSection } from '@/types/sanity';

// Hook pour les chatons
export const useKittens = () => {
  return useQuery({
    queryKey: ['kittens'],
    queryFn: api.getKittens,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAvailableKittens = () => {
  return useQuery({
    queryKey: ['kittens', 'available'],
    queryFn: api.getAvailableKittens,
    staleTime: 5 * 60 * 1000,
  });
};

export const useKitten = (id: string) => {
  return useQuery({
    queryKey: ['kitten', id],
    queryFn: () => api.getKittenById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Hook pour les femelles
export const useFemelles = () => {
  return useQuery({
    queryKey: ['femelles'],
    queryFn: api.getFemelles,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useFemelle = (id: string) => {
  return useQuery({
    queryKey: ['femelle', id],
    queryFn: () => api.getFemelleById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
};

// Hook pour les mâles
export const useMales = () => {
  return useQuery({
    queryKey: ['males'],
    queryFn: api.getMales,
    staleTime: 10 * 60 * 1000,
  });
};

export const useMale = (id: string) => {
  return useQuery({
    queryKey: ['male', id],
    queryFn: () => api.getMaleById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
};

// Hook pour les portées
export const useLitters = () => {
  return useQuery({
    queryKey: ['litters'],
    queryFn: api.getLitters,
    staleTime: 10 * 60 * 1000,
  });
};

export const useLitter = (id: string) => {
  return useQuery({
    queryKey: ['litter', id],
    queryFn: () => api.getLitterById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
};

// Hook pour les actualités
export const useActualites = () => {
  return useQuery({
    queryKey: ['actualites'],
    queryFn: api.getActualites,
    staleTime: 5 * 60 * 1000,
  });
};

export const useActualite = (slug: string) => {
  return useQuery({
    queryKey: ['actualite', slug],
    queryFn: () => api.getActualiteBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

// Hook pour la section À propos
export const useAbout = () => {
  return useQuery({
    queryKey: ['about'],
    queryFn: api.getAbout,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
};

// Hook pour les paramètres du site
export const useSiteSettings = () => {
  return useQuery({
    queryKey: ['siteSettings'],
    queryFn: api.getSiteSettings,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
};
