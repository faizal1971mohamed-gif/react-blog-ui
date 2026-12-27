# React Blog UI (Mini Project)

A small blog layout built with React and Vite.

## Features
- Post cards rendered from a JSON file (`src/data/posts.json`)
- **Search** by title, text or author
- **Filter** by category (with post counts)
- Search and filter work together
- "No posts found" message with a button to clear everything

## Components
| Component | Job |
|-----------|-----|
| `SearchBar` | Controlled search input |
| `CategoryFilter` | Category chips |
| `PostCard` | One blog post card |

`App.jsx` keeps the `query` and `category` state and filters the posts.
The posts in the JSON file are sample data.

## Run it
```bash
npm install
npm run dev
```

## Live demo
https://faizal1971mohamed-gif.github.io/react-blog-ui/
