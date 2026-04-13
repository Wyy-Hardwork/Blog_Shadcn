import { useEffect, useLayoutEffect, useRef, useState } from "react"
import "./index.less"
import { BlurFade } from "@/components/ui/blur-fade"
import { Dock, DockIcon } from "@/components/ui/dock"
import SearchBar from "@/components/search-bar"
import BookCard, { type BookProps } from "@/components/book-card"
import BookSwiper from "@/components/book-swiper"

const Home = ({}) => {
  const [allowScroll, setAllowScroll] = useState(false)

  const [list, setList] = useState<BookProps[]>([])

  const BookList = list.map((item) => <BookCard key={item.title} {...item} />)

  useEffect(() => {
    const t = setTimeout(() => {
      setAllowScroll(true) // 动画结束后恢复滚动
    }, 1300) // 动画完成后，恢复滚动

    return () => {
      clearTimeout(t)
    }
  })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    new Promise<BookProps[]>((res) => {
      timer = setTimeout(() => {
        res([
          { title: "的的能对是好好能", author: "的对能不", img: "/5.jpg" },
          { title: "你好对对好我你你", author: "好能对好", img: "/5.jpg" },
          { title: "对对我是好你的能", author: "不的对能", img: "/5.jpg" },
          { title: "你好能能好是是我", author: "好对对不", img: "/5.jpg" },
          { title: "你的好对对我能不", author: "能好不的", img: "/5.jpg" },
          { title: "是我好好不对能的", author: "对不你好", img: "/5.jpg" },
          { title: "能能是对好你我的", author: "好的能不", img: "/5.jpg" },
          { title: "不对好能我你是的", author: "你好对对", img: "/5.jpg" },
          { title: "好好不你能是对我", author: "的能不好", img: "/5.jpg" },
          { title: "是对能我好不你的", author: "能好对不", img: "/5.jpg" },
          { title: "我的你能好是不对", author: "好不能的", img: "/5.jpg" },
          { title: "能不你好的是对我", author: "对能不好", img: "/5.jpg" },
          { title: "好我对是能不你的", author: "你好不能", img: "/5.jpg" },
          { title: "是对你的我不好的", author: "能的对好", img: "/5.jpg" },
          { title: "你好的不能是对我", author: "不你好能", img: "/5.jpg" },
          { title: "我好的不能你是对", author: "对好的能", img: "/5.jpg" },
          { title: "能好不的是我对你", author: "好不能对", img: "/5.jpg" },
          { title: "对你是我不好的能", author: "能不你好", img: "/5.jpg" },
          { title: "好我你不的能是对", author: "的能对好", img: "/5.jpg" },
          { title: "是不能对你的我好", author: "你对好不", img: "/5.jpg" },
        ])
      }, 1000)
    }).then((res) => {
      setList(res)
      console.log(res)
    })
    return () => clearTimeout(timer)
  }, [])

  // 获取书籍容器高度,以实现sticky背景覆盖整个推荐书籍部分,90来自顶部栏,固定90px
  const refA = useRef<HTMLDivElement>(null)

  const refB = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setTimeout(() => {
        const height = entries[0].contentRect.height
        refB.current!.style.height = height + 90 + "px"
        console.log(refA.current?.offsetHeight)
      }, 1300)
    })

    observer.observe(refA.current!)

    return () => observer.disconnect()
  }, [])
  return (
    <>
      <div className="progress-bar z-1"></div>
      <div
        className={`relative max-w-screen ${allowScroll ? "h-none" : "h-screen overflow-hidden"} `}
      >
        <div className="logo-in absolute flex h-screen w-screen items-center justify-center bg-amber-50">
          <img src="/book.svg" className="book-ani-a size-18" />
          <div className="h-2.25rem font-box-a flex justify-center overflow-hidden">
            <div className="font-ani-a text-4xl font-bold">轻</div>
            <div className="font-ani-b text-4xl font-bold">小</div>
            <div className="font-ani-c text-4xl font-bold">说</div>
            <div className="font-ani-d text-4xl font-bold">书</div>
            <div className="font-ani-e text-4xl font-bold">架</div>
          </div>
        </div>

        {/* 此处需要计算高度,高度通过计算书籍和顶部和实现 */}
        <div className="logo-out w-screen" ref={refB}>
          <img
            src="/bg.png"
            className="bg-a sticky top-0 h-screen w-full object-cover"
          />

          <div className="grid translate-y-[-100vh] grid-cols-1 gap-4 py-4">
            <BlurFade delay={0.8} inView>
              <div
                ref={refA}
                className="relative flex items-center justify-between"
              >
                <div className="hidden font-mono text-xl font-bold tracking-tighter text-pretty text-white sm:text-3xl xl:block xl:text-4xl/none">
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
              <BookSwiper list={list} />
            </BlurFade>

            <BlurFade delay={1.2} inView>
              <div
                ref={refA}
                className="grid grid-cols-2 gap-2 px-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 md:gap-4 xl:grid-cols-10 xl:gap-5 xl:px-44"
              >
                {BookList}
              </div>
            </BlurFade>
          </div>
        </div>

        <div className="h-screen bg-gray-800">我十二號</div>
      </div>
    </>
  )
}

export default Home
