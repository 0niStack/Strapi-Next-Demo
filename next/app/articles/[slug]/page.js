import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

const STRAPI = process.env.STRAPI_URL || 'http://localhost:1337';

export default async function Article({ params }) {
  const { slug } = await params;
  const res = await fetch(`${STRAPI}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}`, { cache: 'no-store' });
  const { data } = await res.json();
  if (!data || data.length === 0) notFound();
  const a = data[0];

  return (
    <main>
      <Link href="/">&larr; Back</Link>
      <h1>{a.title}</h1>
      <p style={{ whiteSpace: 'pre-wrap' }}>{a.content}</p>
    </main>
  );
}
