/** Facts about a page for search engines, as schema.org describes them. */
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      // "<" could end the script tag early
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          ...data,
        }).replace(/</g, '\\u003c'),
      }}
      type="application/ld+json"
    />
  );
}
