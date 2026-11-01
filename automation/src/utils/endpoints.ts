const endpoints = {
    home: '/',
    logo: '/home',
    movies: '/movies',
    schedule: '/schedule',
    cinemas: '/cinemas',
    news: '/news',
    shop: '/shop',
    rules: '/rules',
    contact: '/contact',
    prices: '/prices',
    terms: '/terms',
    gdpr: '/gdpr',
    cookies: '/cookies',
    login: '/login',
    appStore: 'https://apps.apple.com/ro/app/cineplex/id6473834156',
    googlePlay:
        'https://play.google.com/store/apps/details?id=ro.appsmart.cineplex&pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1',
    social: {
        facebook: 'https://www.facebook.com/CineplexMoldova/',
        telegram: 'https://t.me/CineplexMoldova',
        instagram: 'https://www.instagram.com/cineplex_moldova/',
        youtube: 'https://www.youtube.com/@cineplexmoldova/',
        tiktok: 'https://www.tiktok.com/@cineplexmoldova/',
    },
} as const;

export default endpoints;

export type SocialNetwork = keyof typeof endpoints.social;
