import { EditorView } from '@/components/editor/dynamic-editor';
import { notFound } from 'next/navigation';

export default async function PostPage({ params }: { params: { id: string } }) {

  const { id } = await params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts/${id}`, { cache: 'no-store' });
  if (!res.ok) return notFound();

  const post = await res.json();

  return (
    <article className="max-w-3xl mx-auto ">
      <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
      <div>
        <EditorView initialContent={post.json} />
      </div>
    </article>
  );
}