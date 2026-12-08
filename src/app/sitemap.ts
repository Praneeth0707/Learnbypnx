import type { MetadataRoute } from 'next';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';
import { TOOLS_CATALOG } from '@/data/tools';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const now = new Date();

  const staticRoutes = [
    '',
    '/paths',
    '/tools',
    '/academies/aptitude',
    '/academies/communication',
    '/academies/core-subjects',
    '/practice',
    '/exams',
    '/playground',
    '/lab',
    '/projects',
    '/notes',
    '/careers',
    '/careers/telangana',
    '/careers/exams',
    '/tutor',
    '/courses/generated',
    '/search',
    '/progress',
    '/profile',
    '/certificates',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
  }));

  const chapterRoutes = TEXTBOOK_CHAPTERS.map((ch) => ({
    url: `${base}/learn/${ch.skillSlug}/${ch.slug}`,
    lastModified: now,
  }));

  const toolRoutes = TOOLS_CATALOG.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    lastModified: now,
  }));

  const skillRoutes = ALL_SKILL_ROADMAPS.map((s) => ({
    url: `${base}/paths/${s.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...chapterRoutes, ...toolRoutes, ...skillRoutes];
}
