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

const BookCardSwiper = ({ title, author, img }: BookProps) => {
  return (
    <>
      <div className="text-white">
        <div className="duration-300">
          <img src={img || "/6.jpg"} alt="" />
        </div>
        <div className="flex justify-center pt-1 text-xl font-semibold">
          <div className="line-clamp-2">{title}</div>
        </div>
        <div className="text-md flex justify-center">
          <div className="truncate">{author}</div>
        </div>
      </div>
    </>
  )
}

export default BookCardSwiper
