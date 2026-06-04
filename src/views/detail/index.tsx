import { getDetail } from "@/utils/spider"
import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { BlurFade } from "@/components/ui/blur-fade"
import SearchBar from "@/components/search-bar"
import { useNavigate } from "react-router-dom"
import { DEFAULT_NOVEL_DETAIL, type Volume } from "@/utils/parseBooks"
import InfoCard from "@/components/info-card"
import Loading from "@/components/loading"

const Detail = () => {
  const { id } = useParams()

  console.log(id)

  const { data = DEFAULT_NOVEL_DETAIL, isLoading } = useQuery({
    queryKey: ["novel-detail", id],
    queryFn: () => getDetail(id!),
  })
  console.log(data)

  const navigate = useNavigate()

  const VolumeCard = ({ volume }: { volume: Volume }) => {
    return (
      <div
        onClick={() => {
          navigate(`/catalog/${id}/${volume.id}`)
        }}
        className="cursor-pointer overflow-hidden rounded-xl bg-white/10 backdrop-blur-md transition-all hover:scale-105"
      >
        <img
          src={volume.img || "/6.jpg"}
          alt={volume.title}
          className="aspect-3/4 w-full object-cover"
        />
        <div className="p-3">
          <div className="line-clamp-2 text-white"> {volume.title} </div>
        </div>
      </div>
    )
  }

  const Detail = () => {
    const navigate = useNavigate() // TODO:
    const detail = data ?? DEFAULT_NOVEL_DETAIL
    return (
      <>
        {isLoading && <Loading />}
        <div className="relative min-h-screen">
          {/* 背景 */}
          <div className="fixed inset-0 -z-10">
            <img
              src={detail.cover || "/6.jpg"}
              alt=""
              className="h-full w-full scale-110 object-cover blur-3xl"
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>
          {/* 顶部 */}
          <BlurFade delay={0.1} inView>
            <div className="flex items-center justify-between px-4 py-4 xl:px-44">
              <button
                onClick={() => navigate(`/`)}
                className="min-w-14 rounded-lg bg-white/10 px-2 py-1 text-white backdrop-blur-md xl:px-4 xl:py-2"
              >
                <div>主页</div>
              </button>
              <div className="pl-2">
                <SearchBar />
              </div>
            </div>
          </BlurFade>
          {/* 基础信息 */}
          <BlurFade delay={0.2} inView>
            <div className="flex flex-col gap-8 px-4 py-8 xl:flex-row xl:px-44">
              {/* 封面 */}
              <div className="mx-auto shrink-0 xl:mx-0">
                <img
                  src={detail.cover || "/6.jpg"}
                  alt={detail.title}
                  className="w-64 rounded-2xl shadow-2xl"
                />
              </div>
              {/* 信息 */}
              <div className="flex-1 text-white">
                <h1 className="text-4xl font-bold"> {detail.title} </h1>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded bg-white/20 px-3 py-1">
                    {detail.status}
                  </span>
                  <span className="rounded bg-white/20 px-3 py-1">
                    {detail.publisher}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {detail.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/10 px-2 py-1 text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
                  <InfoCard title="字数" value={detail.words} />
                  <InfoCard title="总推荐" value={detail.totalRecommend} />
                  <InfoCard title="最后更新" value={detail.updateTime} />
                </div>
                <div className="mt-8 rounded-xl bg-white/10 p-5 backdrop-blur-md">
                  <div className="text-sm text-gray-300"> 最新章节 </div>
                  <div className="mt-2 text-xl font-bold">
                    {detail.latestChapter}
                  </div>
                  <div className="mt-2 text-gray-400">
                    {detail.latestUpdateTime}
                  </div>
                </div>
              </div>
            </div>
          </BlurFade>
          {/* 简介 */}
          <BlurFade delay={0.4} inView>
            <div className="mx-4 rounded-2xl bg-white/10 p-6 text-white backdrop-blur-md xl:mx-44">
              <h2 className="mb-4 text-2xl font-bold"> 内容简介 </h2>
              <p className="leading-8 whitespace-pre-wrap text-gray-200">
                {detail.desc}
              </p>
            </div>
          </BlurFade>
          {/* 卷册 */}
          <BlurFade delay={0.6} inView>
            <div className="px-4 py-10 xl:px-44">
              <div className="mb-6 text-2xl font-bold text-white">
                全部卷册（{detail.volumes.length}）
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {detail.volumes.map((volume) => (
                  <VolumeCard key={volume.id} volume={volume} />
                ))}
              </div>
            </div>
          </BlurFade>
        </div>
      </>
    )
  }

  return (
    <>
      <Detail />
    </>
  )
}

export default Detail
