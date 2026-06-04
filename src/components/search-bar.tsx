import { useState } from "react"
import { useNavigate } from "react-router-dom"

const SearchBar = () => {
  const [keyword, setKeyword] = useState("")
  const navigate = useNavigate()

  const handleSearch = () => {
    if (!keyword.trim()) return
    navigate(`/search/${encodeURIComponent(keyword)}`)
  }

  return (
    <div className="flex w-full max-w-md items-center justify-between rounded-full border border-gray-300 bg-white/10 p-2 backdrop-blur-md">
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch()
        }}
        placeholder="输入搜索..."
        className="w-full rounded-full bg-transparent px-4 py-2 text-white outline-none focus:bg-white focus:text-black"
      />

      <button
        onClick={handleSearch}
        className="flex h-8 w-8 items-center justify-center rounded-full"
      >
        <img src="/search.svg" className="h-4 w-4" />
      </button>
    </div>
  )
}

export default SearchBar
