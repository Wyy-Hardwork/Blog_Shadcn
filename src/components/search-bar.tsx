const SearchBar = () => {
  return (
    <div className="flex w-full max-w-md items-center justify-between rounded-full border border-gray-300 p-2">
      {/* 输入框 */}
      <input
        type="text"
        placeholder="输入搜索..."
        className="focus:ring-white-500 line-clamp-1 w-full rounded-full px-4 py-2 text-white duration-300 focus:bg-white focus:text-black focus:outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            alert("触发搜索")
          }
        }}
      />

      {/* 搜索图标 */}
      <div
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
        onClick={() => {
          alert("触发搜索")
        }}
      >
        <img src="/search.svg" alt="Search" className="h-4 w-4" />
      </div>
    </div>
  )
}

export default SearchBar
