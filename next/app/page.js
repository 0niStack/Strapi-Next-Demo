import Link from 'next/link';

export const dynamic = 'force-dynamic';

const STRAPI = process.env.STRAPI_URL || 'http://localhost:1337';

export default async function Home() {
  const res = await fetch(`${STRAPI}/api/articles?sort=createdAt:desc`, { cache: 'no-store' });
  const { data } = await res.json();

  return (
    <main>
      <h1>Articles</h1>
      <ul>
        {data.map((a) => (
          <li key={a.documentId}>
            <Link href={`/articles/${a.slug}`}>{a.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
