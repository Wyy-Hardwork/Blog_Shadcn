import { useEffect, useLayoutEffect, useRef, useState } from "react"
import "./index.less"
import { BlurFade } from "@/components/ui/blur-fade"
import { Dock, DockIcon } from "@/components/ui/dock"
import SearchBar from "@/components/search-bar"
import BookCard from "@/components/book-card"
import BookSwiper from "@/components/book-swiper"
import { getWeekClickRank, getWeekVoteRank } from "@/utils/spider"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { WordRotate } from "@/components/ui/word-rotate"

const Home = ({}) => {
  // 路由
  const navigate = useNavigate()

  const [allowScroll, setAllowScroll] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setAllowScroll(true) // 动画结束后恢复滚动
    }, 1300) // 动画完成后，恢复滚动

    return () => {
      clearTimeout(t)
    }
  })

  // 获取书籍容器高度,以实现sticky背景覆盖整个推荐书籍部分,90来自顶部栏,固定90px
  const refA = useRef<HTMLDivElement>(null)

  const refB = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setTimeout(() => {
        const height = entries[0].contentRect.height
        try {
          refB.current!.style.height = height + 90 + 751 + "px"
        } finally {
        }
        console.log(refA.current?.offsetHeight)
      }, 1300)
    })

    observer.observe(refA.current!)

    return () => observer.disconnect()
  }, [])

  // 获取周推荐书籍信息,用于上方
  const { data: swiperBook = [] } = useQuery({
    queryKey: ["week-vote-rank"],
    queryFn: getWeekVoteRank,
  })
  const [activeIndex, setActiveIndex] = useState(0)

  // 获取周点击书籍信息,用于下方
  const { data: books = [] } = useQuery({
    queryKey: ["week-rank"],
    queryFn: getWeekClickRank,
  })
  // 周点击书籍展示
  const BookList = books.map((item) => (
    <div
      key={item.url}
      className="rounded-xl bg-white/10 p-4 backdrop-blur-md duration-200 hover:scale-101"
      onClick={() => {
        navigate(`/pages/${item?.url}`)
      }}
    >
      <BookCard key={item.title} {...item} />
    </div>
  ))

  // 展示一次logo
  const [showSplash, setShowSplash] = useState(
    sessionStorage.getItem("splash") !== "done"
  )

  useEffect(() => {
    if (!showSplash) return

    const timer = setTimeout(() => {
      setShowSplash(false)
      sessionStorage.setItem("splash", "done")
    }, 3000)

    return () => clearTimeout(timer)
  }, [showSplash])

  return (
    <>
      <div className="progress-bar z-1"></div>

      <div
        className={`relative max-w-screen ${allowScroll ? "h-none" : "h-screen overflow-hidden"} `}
      >
        {showSplash && (
          <div className="logo-in absolute flex h-screen w-screen items-center justify-center bg-amber-50">
            <img src="/book.svg" className="book-ani-a size-18" />
            <div className="h-2.25rem font-box-a flex justify-center overflow-hidden">
              <div className="font-ani-a text-4xl font-bold">X</div>
              <div className="font-ani-b text-4xl font-bold">s</div>
              <div className="font-ani-c text-4xl font-bold">的</div>
              <div className="font-ani-d text-4xl font-bold">书</div>
              <div className="font-ani-e text-4xl font-bold">架</div>
            </div>
          </div>
        )}

        {/* 此处需要计算高度,高度通过计算书籍和顶部和实现 */}
        <div
          className={`${showSplash ? "logo-out" : "logo-out-fast"} w-screen text-white`}
          ref={refB}
        >
          <div className="sticky top-0 h-screen overflow-hidden">
            <img
              src="/bg.png"
              className={`${showSplash ? "bg-a" : "bg-a-fast"} h-full w-full object-cover`}
            />
          </div>

          <div className="grid translate-y-[-100vh] grid-cols-1 gap-4 py-4">
            <BlurFade delay={0.8} inView>
              <div
                ref={refA}
                className="relative flex items-center justify-between xl:px-4"
              >
                <div className="hidden font-mono text-xl font-bold tracking-tighter text-pretty sm:text-3xl xl:block xl:text-4xl/none">
                  Xiaoshi's bookshelf
                </div>

                <div>
                  <SearchBar />
                </div>

                <div className="ml-3">
                  <Dock className="mt-0">
                    <DockIcon>
                      <a href="https://space.bilibili.com/24122825">
                        <img src="/bilibili.svg" />
                      </a>
                    </DockIcon>
                    <DockIcon>
                      <a href="https://steamcommunity.com/profiles/76561198321907169/">
                        <img src="/steam.svg" />
                      </a>
                    </DockIcon>
                  </Dock>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={1} inView>
              <div className="xl-h-152.5 flex">
                <div
                  className="hidden pl-2 xl:block xl:pl-44"
                  onClick={() => {
                    navigate(`/pages/${swiperBook[activeIndex]?.url}`)
                  }}
                >
                  <div className="h-152.5 w-100 overflow-hidden rounded-md">
                    <img
                      src={swiperBook[activeIndex]?.img ?? "/6.jpg"}
                      alt=""
                      className="h-152.5 w-100"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between px-4">
                  <div className="mb-4 hidden xl:block">
                    <div className="pb-5 text-3xl font-bold">
                      {swiperBook[activeIndex]?.title}
                    </div>

                    <div className="pb-3 text-xl">
                      <span className="text-gray-100">作者</span>{" "}
                      {swiperBook[activeIndex]?.author}
                    </div>

                    <div className="line-clamp-4 min-h-28 text-xl">
                      {swiperBook[activeIndex]?.desc}
                    </div>

                    <div className="flex justify-between pt-8 pb-2">
                      <div>
                        <span className="rounded-md border-2 border-white p-1">
                          最新章节
                        </span>{" "}
                        {swiperBook[activeIndex]?.latestChapter}
                      </div>
                      <div> {swiperBook[activeIndex]?.updateTime}</div>
                    </div>
                  </div>

                  <div>
                    <BookSwiper
                      list={swiperBook}
                      setActiveIndex={setActiveIndex}
                    />
                  </div>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={1.2} inView>
              <div className="xl-xl flex items-center justify-between px-2 py-4 text-xl font-bold xl:px-44">
                <div>月度推荐</div>
                <div>
                  <WordRotate
                    duration={2000}
                    words={["有问题或者bug", "b站私信我"]}
                  />
                </div>
              </div>
              <div
                ref={refA}
                className="grid grid-cols-1 gap-2 px-2 sm:grid-cols-2 sm:gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-2 xl:gap-5 xl:px-44"
              >
                {BookList}
              </div>
            </BlurFade>
          </div>
        </div>

        <div className="h-screen bg-gray-800">
          <img
            className="max-w-80vw"
            src="https://count.moeyy.cn/get/@:9999"
            alt="你的网络不太好喵～"
          />
        </div>
      </div>
    </>
  )
}

export default Home
