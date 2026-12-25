import type { Metadata } from 'next';

import { SectionOverview } from '@/components/layout/SectionOverview';
import { resolveLocale } from '@/i18n/locale';
import { getCollection, getPage } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import type { WorkArea } from '@/types/content';

// Çalışmalarımız — genel bakış
const PATH = '/calismalarimiz';

export async function generateMetadata({ params }: PageProps<'/[locale]/calismalarimiz'>): Promise<Metadata> {
  return pageMetadata(PATH, await resolveLocale(params));
}

export default async function OurWorkPage({ params }: PageProps<'/[locale]/calismalarimiz'>) {
  const locale = await resolveLocale(params);
  const [page, areas] = await Promise.all([getPage(PATH, locale), getCollection<WorkArea>('work-areas', locale)]);
  const icons = Object.fromEntries(areas.map((area) => [area.href, area.icon]));

  return <SectionOverview path={PATH} locale={locale} page={page} icons={icons} />;
}
