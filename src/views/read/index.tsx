import Loading from "@/components/loading"
import SearchBar from "@/components/search-bar"
import { BlurFade } from "@/components/ui/blur-fade"
import { DEFAULT_READ_DETAIL } from "@/utils/parseBooks"
import { getRead } from "@/utils/spider"
import { useQuery } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"

function toTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // 平滑滚动
  })
}

const Read = () => {
  const navigate = useNavigate()
  const { id, volumeid, chapterid } = useParams()

  let { data = DEFAULT_READ_DETAIL, isLoading } = useQuery({
    queryKey: ["read", id, volumeid, chapterid],
    queryFn: () => getRead(id!, chapterid!),
  })
  console.log(data)

  return (
    <>
      {isLoading && <Loading />}
      <div className="relative min-h-screen">
        {/* 背景 */}
        <div className="fixed inset-0 -z-10">
          <img
            src="/bg.png"
            className="h-full w-full scale-110 object-cover blur-3xl"
          />

          <div className="absolute inset-0 bg-black/80" />
        </div>

        {/* 阅读区 */}
        <BlurFade delay={0.2} inView>
          <div className="px-4 py-10 sm:mx-20 md:mx-32 lg:mx-44 xl:mx-100 xl:px-44 2xl:mx-120">
            <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
              <div className="mb-2 text-center text-2xl text-white">
                {data.title}
              </div>

              <div
                className="prose prose-invert max-w-none text-lg leading-loose text-gray-100 [&_img]:mx-auto [&_img]:rounded-xl [&_img]:shadow-xl [&_p]:mb-6"
                dangerouslySetInnerHTML={{
                  __html: data.content,
                }}
              />
            </div>
          </div>
        </BlurFade>

        {/* 翻页 */}
        <BlurFade delay={0.3} inView>
          <div className="px-4 pb-12 xl:px-44">
            <div className="flex justify-between gap-4">
              <button
                onClick={() => {
                  toTop()
                  if (data.prevUrl) {
                    navigate(`/read/${id}/${volumeid}/${data.prevUrl}`)
                  } else {
                    navigate(`/catalog/${id}/${volumeid}`)
                  }
                }}
                className="flex-1 rounded-xl bg-white/10 py-4 text-white backdrop-blur-md"
              >
                {data.prevTitle}
              </button>

              <button
                onClick={() => {
                  toTop()
                  navigate(`/catalog/${id}/${volumeid}`)
                }}
                className="flex-1 rounded-xl bg-white/10 py-4 text-white backdrop-blur-md"
              >
                目录
              </button>

              <button
                onClick={() => {
                  toTop()
                  if (data.nextUrl) {
                    navigate(`/read/${id}/${volumeid}/${data.nextUrl}`)
                  } else {
                    navigate(`/catalog/${id}/${volumeid}`)
                  }
                }}
                className="flex-1 rounded-xl bg-white/10 py-4 text-white backdrop-blur-md"
              >
                {data.nextTitle}
              </button>
            </div>
          </div>
        </BlurFade>
      </div>
    </>
  )
}

export default Read
