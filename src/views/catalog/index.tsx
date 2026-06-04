import { getVolume } from "@/utils/spider"
import { useQuery } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"
import { BlurFade } from "@/components/ui/blur-fade"
import SearchBar from "@/components/search-bar"
import { DEFAULT_VOLUME_DETAIL } from "@/utils/parseBooks"
import InfoCard from "@/components/info-card"
import Loading from "@/components/loading"

const VolumePage = () => {
  const { id, volumeid } = useParams()

  const navigate = useNavigate()

  const { data = DEFAULT_VOLUME_DETAIL, isLoading } = useQuery({
    queryKey: ["volume-detail", id, volumeid],
    queryFn: () => getVolume(id!, volumeid!),
    enabled: !!id && !!volumeid,
  })
  console.log(data)

  return (
    <>
      {isLoading && <Loading />}
      <div className="relative min-h-screen">
        {/* 背景 */}
        <div className="fixed inset-0 -z-10">
          <img
            src={data.cover || "/6.jpg"}
            alt=""
            className="h-full w-full scale-110 object-cover blur-3xl"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* 顶部 */}
        <BlurFade delay={0.1} inView>
          <div className="flex items-center justify-between px-4 py-4 xl:px-44">
            <button
              onClick={() => navigate(`/pages/${id}`)}
              className="min-w-14 rounded-lg bg-white/10 px-2 py-1 text-white backdrop-blur-md xl:px-4 xl:py-2"
            >
              卷页
            </button>

            <div className="pl-2">
              <SearchBar />
            </div>
          </div>
        </BlurFade>

        {/* 卷信息 */}
        <BlurFade delay={0.2} inView>
          <div className="px-4 py-8 xl:px-44">
            <div className="flex flex-col gap-8 xl:flex-row">
              {/* 封面 */}
              <div className="mx-auto shrink-0 xl:mx-0">
                <img
                  src={data.cover || "/6.jpg"}
                  alt={data.title}
                  className="w-64 rounded-2xl shadow-2xl"
                />
              </div>

              {/* 信息 */}
              <div className="flex-1 text-white">
                <h1 className="text-4xl font-bold">{data.title}</h1>

                <div className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
                  <InfoCard title="章节数" value={data.chapters.length} />

                  <InfoCard title="卷号" value={volumeid ?? "-"} />
                </div>

                <div className="mt-8 rounded-xl bg-white/10 p-5 backdrop-blur-md">
                  <div className="text-sm text-gray-300">卷简介</div>

                  <div className="mt-3 leading-8 whitespace-pre-wrap text-gray-200">
                    {data.desc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* 章节列表 */}
        <BlurFade delay={0.4} inView>
          <div className="px-4 py-10 xl:px-44">
            <div className="mb-6 text-2xl font-bold text-white">
              全部章节（{data.chapters.length}）
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  onClick={() => {
                    navigate(`/read/${id}/${volumeid}/${chapter.id}`)
                  }}
                  className="cursor-pointer rounded-xl bg-white/10 p-5 text-white backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white/20"
                >
                  <div className="text-sm text-gray-400">Chapter</div>

                  <div className="mt-2 text-lg font-semibold">
                    {chapter.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>
      </div>
    </>
  )
}

export default VolumePage
