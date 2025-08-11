import Link from 'next/link'

export default async function BlogsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts`, { cache: 'no-store' })
  const posts = await res.json()

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Todos os posts</h1>
      <ul className="space-y-2">
        {posts.map((post: any) => (
          <li key={post.id}>
            <Link href={`/blogs/${post.id}`} className="text-blue-600 underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}