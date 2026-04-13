import BookCard from "./book-card"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "@/styles/swiper.css"
import { type BookProps } from "./book-card"
import { useEffect, useState } from "react"

// 这里的 props 类型声明
interface BookSwiperProps {
  list: BookProps[]
}

const BookSwiper = ({ list }: BookSwiperProps) => {
  // 在加载时初始化设备宽度为当前窗口宽度
  const [deviceWidth, setDeviceWidth] = useState(window.innerWidth)

  // 更新设备宽度
  useEffect(() => {
    const handleResize = () => {
      setDeviceWidth(window.innerWidth)
    }

    // 监听窗口大小变化
    window.addEventListener("resize", handleResize)

    // 清除监听
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  let spaceBetween = 10
  let slidesPerView = 6

  // 根据设备宽度设置不同的值
  if (deviceWidth <= 384) {
    spaceBetween = 2
    slidesPerView = 2 // 移动设备
  } else if (deviceWidth <= 448) {
    spaceBetween = 4
    slidesPerView = 4 // 平板设备
  } else {
    spaceBetween = 10
    slidesPerView = 6 // 桌面设备
  }

  return (
    <>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        className="duration-300"
        autoplay={true}
      >
        {list.map((item) => (
          <SwiperSlide key={item.title}>
            {({ isActive }) => (
              <div>
                {isActive ? (
                  <BookCard {...item} />
                ) : (
                  <div className="scale-50">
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
