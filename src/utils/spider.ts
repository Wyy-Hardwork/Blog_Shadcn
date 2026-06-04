import axios from "axios"
import {
  DEFAULT_NOVEL_DETAIL,
  DEFAULT_READ_DETAIL,
  parseBooks,
  parseNovelDetail,
  parseRead,
  parseVolume,
  type NovelDetail,
  type ReadContent,
  type VolumeDetail,
} from "./parseBooks"

const spider = axios.create({
  timeout: 10000,
})

spider.interceptors.response.use((response) => response.data)

export const get = <T = any>(url: string) => spider.get<any, T>(url)

export const post = <T = any>(url: string, data?: any) =>
  spider.post<any, T>(url, data)

// 获取周点击
const getWeekClickRank = async () => {
  try {
    const res = await get<string>("/novels/top/weekvisit/1.html")
    const books = parseBooks(res)
    return books
  } catch (err) {
    return []
  }
}

// 获取周推荐
const getWeekVoteRank = async () => {
  try {
    const res = await get<string>("/novels/top/weekvote/1.html")
    const books = parseBooks(res)
    books.length = 15
    return books
  } catch (err) {
    return []
  }
}

// 书籍详情
const getDetail = async (id: string): Promise<NovelDetail> => {
  try {
    const res = await get<string>(`/detail/novel/${id}.html`)
    const books = parseNovelDetail(res)
    return books
  } catch (err) {
    return DEFAULT_NOVEL_DETAIL
  }
}

// 章节页面
const getVolume = async (
  bookid: string,
  volumeid: string
): Promise<VolumeDetail> => {
  try {
    const res = await get<string>(
      `/detail/novel/${bookid}/vol_${volumeid}.html`
    )

    return parseVolume(res)
  } catch {
    return {
      title: "",
      chapters: [],
      cover: "",
      desc: "",
    }
  }
}

// 阅读页面
const getRead = async (id: string, chapterid: string): Promise<ReadContent> => {
  try {
    const res = await get<string>(`/detail/novel/${id}/${chapterid}.html`)
    const books = parseRead(res)
    return books
  } catch (err) {
    return DEFAULT_READ_DETAIL
  }
}

export {
  spider,
  getWeekClickRank,
  getWeekVoteRank,
  getDetail,
  getVolume,
  getRead,
}

// 搜索
export const searchNovels = async (keyword: string) => {
  const res = await fetch(`/base/search/${encodeURIComponent(keyword)}`)
  const data = await res.json()
  console.log(data)

  return data
}
