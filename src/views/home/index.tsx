import { useEffect, useState } from "react"
import "./index.less"
import { BlurFade } from "@/components/ui/blur-fade"
import { Dock, DockIcon } from "@/components/ui/dock"
import SearchBar from "@/components/search-bar"

const Home = ({}) => {
  const [allowScroll, setAllowScroll] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setAllowScroll(true) // 动画结束后恢复滚动
    }, 2900) // 动画完成后，恢复滚动.长度2900见less文件

    return () => {
      clearTimeout(t)
    }
  })
  return (
    <>
      <div
        className={`relative max-w-screen ${allowScroll ? "max-h-none" : "max-h-screen"} overflow-hidden`}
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

        <div className="progress-bar z-1"></div>

        <div className="logo-out h-screen w-screen">
          <img
            src="/bg.png"
            className="bg-a absolute z-0 h-full w-full object-cover"
          />

          <div className="p-4">
            <BlurFade delay={1.6} inView>
              <div className="flex items-center justify-between">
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
          </div>
        </div>

        <div className="h-screen bg-amber-50">我十二號</div>
      </div>
    </>
  )
}

export default Home
