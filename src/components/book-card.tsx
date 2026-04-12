export interface BookProps {
  title: string
  author: string
  img: string
}

const BookCard = ({ title, author, img }: BookProps) => {
  return (
    <>
      <div className="text-white">
        <div>
          <img src={img} alt="" />
        </div>
        <div className="pt-1 text-xl font-semibold">{title}</div>
        <div className="text-md">{author}</div>
      </div>
    </>
  )
}

export default BookCard
