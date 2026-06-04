import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { searchNovels } from "@/utils/spider"
import { type SearchBook } from "@/utils/parseBooks"
import Loading from "@/components/loading"

const SearchPage = () => {
  const { keyword } = useParams()
  const navigate = useNavigate()
  const [books, setBooks] = useState<SearchBook[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (kw: string) => {
    setLoading(true)
    try {
      const data = await searchNovels(kw)
      if (data?.length === 1) {
        navigate(`/pages/${data[0].id}`)
      } else {
        setBooks(data)
      }
    } catch (e) {
      console.error(e)
      setBooks([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (keyword) handleSearch(keyword)
  }, [keyword])

  return (
    <div className="relative min-h-screen">
      {loading && <Loading />}

      {/* 背景 */}
      <div className="fixed inset-0 -z-10">
        <img
          src={books[0]?.cover || "/6.jpg"}
          alt=""
          className="h-full w-full scale-110 object-cover blur-3xl"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* 顶部搜索 */}
      <div className="flex items-center justify-center gap-3 px-4 py-6 xl:px-44">
        {/* 主页按钮 */}
        <button
          className="flex-shrink-0 rounded-md bg-white/10 px-4 py-1 text-white backdrop-blur-md transition-transform duration-300 hover:scale-105 xl:px-6 xl:py-2"
          onClick={() => navigate("/")}
        >
          主页
        </button>

        {/* 搜索框 */}
        <input
          type="text"
          placeholder="搜索小说..."
          defaultValue={keyword || ""}
          className="min-w-12.5 flex-1 rounded-full bg-white/10 px-4 py-2 text-white transition-all placeholder:text-gray-400 focus:ring-1 focus:ring-white/50 focus:outline-none"
          onKeyDown={(e) => {
            if (e.key === "Enter")
              handleSearch((e.target as HTMLInputElement).value)
          }}
        />

        {/* 搜索按钮 */}
        <button
          className="shrink-0 rounded-md bg-white/10 px-4 py-1 text-white backdrop-blur-md transition-transform duration-300 hover:scale-105 xl:px-6 xl:py-2"
          onClick={() => {
            const input = document.querySelector<HTMLInputElement>("input")
            if (input) handleSearch(input.value)
          }}
        >
          搜索
        </button>
      </div>

      {/* 搜索结果 */}
      <div className="space-y-4 px-4 py-6 xl:px-44">
        {books.map((book) => (
          <div
            key={book.id}
            className="flex gap-5 rounded-2xl bg-white/10 p-5 backdrop-blur-md transition-all hover:scale-[1.01] hover:bg-white/15"
            onClick={() => {
              navigate(`/pages/${book.id}`)
            }}
          >
            {/* 封面 */}
            <img
              src={book.cover}
              alt={book.title}
              className="h-40 w-28 shrink-0 rounded-xl object-cover shadow-xl"
            />

            {/* 信息 */}
            <div className="flex flex-1 flex-col text-white">
              <h2 className="line-clamp-2 text-2xl font-bold">{book.title}</h2>
              <div className="mt-2 text-gray-300">{book.author}</div>

              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <span className="rounded-lg bg-white/10 px-3 py-1">
                  {book.library}
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-1">
                  {book.status}
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-1">
                  {book.wordCount}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                {book.keywords.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-3 py-1 text-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                className="mt-4 w-fit rounded-lg bg-white/10 px-4 py-1 text-white backdrop-blur-md"
                onClick={() => navigate(book.url)}
              >
                查看详情
              </button>
            </div>
          </div>
        ))}

        {books.length === 0 && !loading && (
          <div className="py-10 text-center text-gray-400">
            没有搜索到相关小说
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage
