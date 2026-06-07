// utils/parseBooks.ts
// 排行榜页面的书籍数据清洗,一页三十个
export function parseBooks(html: string) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, "text/html")

  return Array.from(doc.querySelectorAll(".rank_d_list")).map((item) => {
    const title =
      item.querySelector(".rank_d_b_name a")?.textContent?.trim() || ""
    const url =
      item.querySelector(".rank_d_b_name a")?.getAttribute("href") || ""
    const img =
      item
        .querySelector(".rank_d_book_img img")
        ?.getAttribute("data-original") ||
      item.querySelector(".rank_d_book_img img")?.getAttribute("src") ||
      ""
    const author =
      item.querySelector(".rank_d_b_cate a")?.textContent?.trim() || ""
    const desc = item.querySelector(".rank_d_b_info")?.textContent?.trim() || ""
    const latestChapter =
      item
        .querySelector(".rank_d_b_last a")
        ?.textContent?.replace("最新章节", "")
        .trim() || ""
    const updateTime =
      item.querySelector(".rank_d_b_time")?.textContent?.trim() || ""
    const rank = item.querySelector(".rank_d_b_num")?.textContent?.trim() || ""
    const id = url.match(/\/novel\/(\d+)\.html/)?.[1] || ""

    return {
      rank: Number(rank),
      title,
      author,
      desc,
      img,
      url: `${id}`,
      latestChapter,
      updateTime,
    }
  })
}

// 详情页数据清洗
export interface Volume {
  id: string
  title: string
  img: string | undefined
  url: string
}

export interface NovelDetail {
  title: string
  cover: string

  status: string
  publisher: string

  tags: string[]

  updateTime: string
  words: string

  totalRecommend: string

  desc: string

  latestChapter: string
  latestUpdateTime: string

  volumes: Volume[]
}

export const DEFAULT_NOVEL_DETAIL: NovelDetail = {
  title: "",
  cover: "",

  status: "",
  publisher: "",

  tags: [],

  updateTime: "",
  words: "",

  totalRecommend: "",

  desc: "",

  latestChapter: "",
  latestUpdateTime: "",

  volumes: [],
}

export const parseNovelDetail = (html: string): NovelDetail => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, "text/html")

  const getMeta = (property: string) =>
    doc
      .querySelector(`meta[property="${property}"]`)
      ?.getAttribute("content")
      ?.trim() || ""

  // 基础信息
  const title =
    getMeta("og:title") ||
    doc.querySelector(".book-title")?.textContent?.trim() ||
    ""

  const cover =
    getMeta("og:image") ||
    doc.querySelector(".book-cover")?.getAttribute("src") ||
    ""

  const status = getMeta("og:novel:status") || ""

  const publisher = getMeta("og:novel:category") || ""

  // 标签
  const tags = Array.from(doc.querySelectorAll(".tag-small-group a"))
    .map((item) => item.textContent?.trim() || "")
    .filter(Boolean)

  // 收藏 / 推荐
  const statText =
    doc
      .querySelectorAll(".book-meta.book-layout-inline")[0]
      ?.textContent?.replace(/\s+/g, " ") || ""

  const totalRecommend = statText.match(/(\d+)\s*次推荐/)?.[1] || ""

  // 字数 / 状态
  const infoText =
    doc
      .querySelectorAll(".book-meta.book-layout-inline")[1]
      ?.textContent?.replace(/\s+/g, " ") || ""

  const words = infoText.match(/([\d.]+\s*万字)/)?.[1] || ""

  // 简介
  const desc =
    getMeta("og:description") ||
    doc
      .querySelector("#bookSummary content")
      ?.textContent?.replace(/\s+/g, " ")
      .trim() ||
    ""

  // 更新时间
  const latestUpdateTime =
    getMeta("og:novel:update_time") ||
    doc
      .querySelector(".book-status .book-meta-l")
      ?.textContent?.replace(/最后更新\s*·/, "")
      .trim() ||
    ""

  const updateTime = latestUpdateTime

  // 最新章节
  const latestChapter =
    getMeta("og:novel:latest_chapter_name") ||
    doc.querySelector(".book-status .book-meta-r p")?.textContent?.trim() ||
    ""

  // 卷列表
  const volumes: Volume[] = Array.from(
    doc.querySelectorAll(".volchapters .module-slide-li")
  ).map((item) => {
    const link = item.querySelector("a")?.getAttribute("href") || ""

    const title = item.querySelector("h3")?.textContent?.trim() || ""

    const imgEl = item.querySelector("img")

    const img =
      imgEl?.getAttribute("data-src") || imgEl?.getAttribute("src") || ""

    let fullImg

    if (img.includes("img3.readpai.com")) {
      fullImg = img.replace("https://img3.readpai.com", "/illusion")
    } else if (!img.startsWith("http")) {
      fullImg = `https://www.bilinovel.com${img}`
    }

    return {
      id: link.match(/vol_(\d+)\.html/)?.[1] || "",
      title,
      img: fullImg,
      url: link,
    }
  })

  return {
    title,
    cover,

    status,
    publisher,

    tags,

    updateTime,
    words,

    totalRecommend,

    desc,

    latestChapter,
    latestUpdateTime,

    volumes,
  }
}

// 目录页数据清洗
export interface Chapter {
  id: string
  title: string
  url: string
}

export interface VolumeDetail {
  title: string
  cover: string
  desc: string
  chapters: Chapter[]
}

export const DEFAULT_VOLUME_DETAIL: VolumeDetail = {
  title: "",
  cover: "",
  desc: "",
  chapters: [],
}

export const parseVolume = (html: string): VolumeDetail => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, "text/html")

  const title =
    doc.querySelector(".book-layout .book-title")?.textContent?.trim() ||
    doc
      .querySelector(".vol-title")
      ?.textContent?.replace(/章节目录.*/, "")
      .trim() ||
    ""

  // 封面
  const cover =
    doc
      .querySelector(".book-cover")
      ?.getAttribute("src")
      ?.replace("https://img3.readpai.com", "/illusion") || ""

  // 简介
  const desc =
    doc
      .querySelector("#bookSummary content")
      ?.innerHTML.replace(/<br\s*\/?>/gi, "\n")
      .replace(/&nbsp;/g, " ")
      .trim() || ""

  const chapters: Chapter[] = Array.from(
    doc.querySelectorAll(".catalog-volume .chapter-li a")
  ).map((item) => {
    const href = item.getAttribute("href") || ""

    return {
      id: href.match(/\/(\d+)\.html/)?.[1] || "",
      title:
        item.querySelector(".chapter-title")?.textContent?.trim() ||
        item.textContent?.trim() ||
        "",
      url: href,
    }
  })

  return {
    title,
    cover,
    desc,
    chapters,
  }
}

// 阅读页数据清洗
export interface ReadContent {
  title: string

  content: string

  prevUrl: string
  nextUrl: string

  prevTitle: string
  nextTitle: string
}

export const DEFAULT_READ_DETAIL: ReadContent = {
  title: "",

  content: "",

  prevUrl: "",
  nextUrl: "",

  prevTitle: "",
  nextTitle: "",
}

export const parseRead = (html: string): ReadContent => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, "text/html")

  // 标题
  const title =
    doc.querySelector("#atitle")?.textContent?.trim() ||
    doc.querySelector("#mlfy_main_text h1")?.textContent?.trim() ||
    ""

  // 正文
  const contentEl =
    doc.querySelector("#acontent") || doc.querySelector("#TextContent")

  // 去广告
  contentEl
    ?.querySelectorAll(".csgo,.co,script,ins,.adsbygoogle")
    .forEach((el) => el.remove())

  // 图片补全 lazyload
  contentEl?.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("data-src") || img.getAttribute("src") || ""

    if (src) {
      img.setAttribute("src", src)
    }
  })

  const content = (contentEl?.innerHTML || "").replaceAll(
    "https://img3.readpai.com",
    "/illusion"
  )

  // 提取数字
  const extractId = (url: string) => url.match(/\/([\d_]+)\.html$/)?.[1] || ""

  // 翻页
  let prevUrl = ""
  let nextUrl = ""

  let prevTitle = ""
  let nextTitle = ""

  // mobile
  const prevBtn = doc.querySelector(".footlink .prevlink")
  const nextBtn = doc.querySelector(".footlink .nextlink")

  if (prevBtn) {
    prevTitle = prevBtn.textContent?.trim() || ""

    const href =
      prevBtn.getAttribute("href") || (prevBtn as HTMLAnchorElement).href

    prevUrl = extractId(href || "")
  }

  if (nextBtn) {
    nextTitle = nextBtn.textContent?.trim() || ""

    const href =
      nextBtn.getAttribute("href") || (nextBtn as HTMLAnchorElement).href

    nextUrl = extractId(href || "")
  }

  // 从 ReadParams 兜底
  const scriptText = Array.from(doc.querySelectorAll("script"))
    .map((s) => s.textContent || "")
    .join("\n")

  if (!prevUrl) {
    const match = scriptText.match(/url_previous:'([^']+)'/)
    prevUrl = extractId(match?.[1] || "")
  }

  if (!nextUrl) {
    const match = scriptText.match(/url_next:'([^']+)'/)
    nextUrl = extractId(match?.[1] || "")
  }

  return {
    title,
    content,
    prevUrl,
    nextUrl,
    prevTitle,
    nextTitle,
  }
}

// 搜索
export interface SearchBook {
  id: string // 小说 ID，例如 5174
  title: string // 小说标题
  cover: string // 封面图 URL
  url: string // 详情页链接
  author: string // 作者
  status: string // 完结/连载
  wordCount: string // 字数，例如 "12.2 万"
  keywords: string[] // 标签数组，例如 ["奇幻", "冒险", "战斗"]
  library?: string // 文库来源
  desc: string
}

export const parseSearch = (html: string): SearchBook[] => {
  const doc = new DOMParser().parseFromString(html, "text/html")
  const list = Array.from(doc.querySelectorAll(".search-result-list"))

  return list.map((el) => {
    const imgEl = el.querySelector(".se-result-book img")
    const linkEl = el.querySelector(".se-result-book a")
    const titleEl = el.querySelector(".se-result-infos .tit a")
    const authorEl = el.querySelector(
      ".se-result-infos .bookinfo a:first-child"
    )
    const libraryEl = el.querySelector(
      ".se-result-infos .bookinfo a:nth-child(3)"
    )
    const statusEl = el.querySelector(
      ".se-result-infos .bookinfo span:nth-of-type(1)"
    )
    const wordCountEl = el.querySelector(
      ".se-result-infos .bookinfo span:nth-of-type(2)"
    )
    const keywordsEl = el.querySelector(".se-result-infos .key-word")

    const descEl = el.querySelector(".se-result-infos p")

    // 提取 id
    let id = ""
    if (linkEl) {
      const match = linkEl.getAttribute("href")?.match(/\/novel\/(\d+)\.html/)
      if (match) id = match[1]
    }

    return {
      id,
      title: titleEl?.textContent?.trim() || "",
      cover: imgEl?.getAttribute("src") || "",
      url: linkEl?.getAttribute("href") || "",
      author: authorEl?.textContent?.trim() || "",
      library: libraryEl?.textContent?.trim() || "",
      status: statusEl?.textContent?.trim() || "",
      wordCount: wordCountEl?.textContent?.trim() || "",
      keywords: keywordsEl?.textContent?.trim().split(/\s+/) || [],
      desc: descEl?.textContent?.trim() || "",
    }
  })
}
