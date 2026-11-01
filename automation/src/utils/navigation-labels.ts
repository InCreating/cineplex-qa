export type Language = 'ro' | 'en' | 'ru';
export type MenuItem = 'movies' | 'schedule' | 'cinemas' | 'news' | 'shop';

export const menuItems: readonly MenuItem[] = ['movies', 'schedule', 'cinemas', 'news', 'shop'];

const navigationLabels: Record<MenuItem, Record<Language, string>> = {
    movies: { ro: 'FILME', en: 'MOVIES', ru: 'ФИЛЬМЫ' },
    schedule: { ro: 'Program', en: 'Schedule', ru: 'Расписание' },
    cinemas: { ro: 'CINEMATOGRAFE', en: 'CINEMAS', ru: 'КИНОТЕАТРЫ' },
    news: { ro: 'NOUTATI', en: 'NEWS', ru: 'НОВОСТИ' },
    shop: { ro: 'SHOP', en: 'SHOP', ru: 'МАГАЗИН' },
};

export function getMenuLabel(item: MenuItem, language: Language): string {
    return navigationLabels[item][language];
}

export function getMenuLabels(language: Language): string[] {
    return menuItems.map((item) => getMenuLabel(item, language));
}
