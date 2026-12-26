// Props: post { title, excerpt, category, author, date, readTime }
export default function PostCard({ post }) {
  const date = new Date(post.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className="post">
      <span className="post-category">{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      <p className="post-meta">
        {post.author} &middot; {date} &middot; {post.readTime} min read
      </p>
    </article>
  )
}
