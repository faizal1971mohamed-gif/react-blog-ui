import { useMemo, useState } from 'react'
import posts from './data/posts.json'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import PostCard from './components/PostCard'

const CATEGORIES = ['All', ...new Set(posts.map((post) => post.category))]

// How many posts each category has (used on the filter chips)
const COUNTS = CATEGORIES.reduce((acc, category) => {
  acc[category] =
    category === 'All' ? posts.length : posts.filter((p) => p.category === category).length
  return acc
}, {})

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const visiblePosts = useMemo(() => {
    const text = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category
      const matchesText =
        text === '' ||
        [post.title, post.excerpt, post.author].some((field) =>
          field.toLowerCase().includes(text)
        )
      return matchesCategory && matchesText
    })
  }, [query, category])

  function clearFilters() {
    setQuery('')
    setCategory('All')
  }

  return (
    <>
      <header className="site-header">
        <h1>Field Notes</h1>
        <p>A small blog about learning web development, coming from Zoology.</p>
      </header>

      <main className="main">
        <section className="controls" aria-label="Search and filter">
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter
            categories={CATEGORIES}
            counts={COUNTS}
            active={category}
            onSelect={setCategory}
          />
        </section>

        <p className="count" role="status">
          Showing {visiblePosts.length} of {posts.length} posts
        </p>

        {visiblePosts.length === 0 ? (
          <div className="empty">
            <p>No posts match your search.</p>
            <button type="button" className="clear" onClick={clearFilters}>
              Clear search and filters
            </button>
          </div>
        ) : (
          <div className="post-grid">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Mohamed Faizal</p>
      </footer>
    </>
  )
}
