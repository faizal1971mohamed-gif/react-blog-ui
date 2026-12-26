// Props: value, onChange
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search">Search posts</label>
      <input
        id="search"
        type="search"
        placeholder="Search by title, text or author"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
