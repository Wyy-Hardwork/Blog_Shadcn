export interface BookProps {
  rank: number
  title: string
  author: string
  desc: string
  img: string
  url: string
  latestChapter: string
  updateTime: string
}

const BookCard = ({
  title,
  author,
  img,
  desc,
  latestChapter,
  updateTime,
}: BookProps) => {
  return (
    <>
      <div className="flex text-white">
        <div className="max-w-1/4 duration-300">
          <img src={img || "/6.jpg"} alt="" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between px-2">
          <div>
            {/* 标题 */}
            <div className="truncate pt-1 text-lg font-bold sm:text-xl md:text-2xl">
              {title}
            </div>

            {/* 作者信息 */}
            <div className="truncate text-sm text-gray-300 sm:text-base md:text-xl">
              {author}
            </div>

            {/* 简介 - 多行省略 */}
            <div className="mt-1 line-clamp-2 text-xs text-white sm:line-clamp-3 sm:text-sm md:text-base">
              {desc}
            </div>
          </div>

          {/* 底部信息 */}
          <div className="flex items-end justify-between pb-2 text-xs sm:text-sm md:text-base">
            <div className="min-w-0 flex-1 truncate">
              <span className="mr-1 inline-block rounded-md border border-white p-0.5 px-1.5 text-xs sm:mr-1.5 sm:px-2 sm:text-sm md:text-base">
                最新章节
              </span>
              <span>{latestChapter}</span>
            </div>
            <div className="ml-2 shrink-0 text-gray-400">{updateTime}</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookCard
