/** The address of the live site, for search engines and shared links. */
export const siteUrl = 'https://konza.inter-webb.com';

/** Without an API address there are no payments and downloads are free. */
export const paymentsOn = () => Boolean(process.env.NEXT_PUBLIC_API_URL);
