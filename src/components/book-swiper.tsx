import BookCard from "./book-card-swiper"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/swiper-bundle.css"
import { type BookProps } from "./book-card"
import { useNavigate } from "react-router-dom"

// 这里的 props 类型声明
interface BookSwiperProps {
  list: BookProps[]
  setActiveIndex: Function
}

const BookSwiper = ({ list, setActiveIndex }: BookSwiperProps) => {
  const navigate = useNavigate()

  return (
    <>
      <Swiper
        modules={[Autoplay]}
        slidesPerView="auto"
        onSlideChange={(item) => {
          console.log(item)
          setActiveIndex(item.activeIndex)
        }}
        onSwiper={(swiper) => console.log(swiper)}
        autoplay={true}
        centeredSlides={false}
        centeredSlidesBounds={true}
        grabCursor={true}
        resistance={false}
        slideToClickedSlide={true}
        speed={1000}
        breakpoints={{
          375: {
            slidesPerView: 2,
            spaceBetween: 5,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 5,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 6,
          },
          1024: {
            slidesPerView: 7,
            spaceBetween: 30,
          },
        }}
      >
        {list.map((item) => (
          <SwiperSlide key={item.title}>
            {({ isActive }) => (
              <div
                onClick={() => {
                  navigate(`/pages/${item?.url}`)
                }}
              >
                {isActive ? (
                  <div className="rounded-sm duration-300 xl:border-5 xl:border-white">
                    <BookCard {...item} />
                  </div>
                ) : (
                  <div>
                    <BookCard {...item} />
                  </div>
                )}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}

export default BookSwiper
