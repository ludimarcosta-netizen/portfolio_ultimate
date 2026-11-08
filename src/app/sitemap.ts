import { MetadataRoute } from 'next';
import { SOLUCOES } from '@/data/solucoes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ultimatetecnologia.com.br';

  const rotasEstaticas: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/solucoes`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const rotasSolucoes: MetadataRoute.Sitemap = SOLUCOES.map((s) => ({
    url: `${baseUrl}/solucoes/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...rotasEstaticas, ...rotasSolucoes];
}
