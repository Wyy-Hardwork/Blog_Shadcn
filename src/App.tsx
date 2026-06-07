import NovelDetail from "@/views/detail"
import Home from "@/views/home"
import { Routes, Route } from "react-router-dom"
import Read from "./views/read"
import Catalog from "./views/catalog"
import SearchPage from "./views/searchpage"
import L2D from "./components/l2d"
import "@/styles/l2d-delay.less"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pages/:id" element={<NovelDetail />} />
        <Route path="/catalog/:id/:volumeid" element={<Catalog />} />
        <Route path="/read/:id/:volumeid/:chapterid" element={<Read />} />
        <Route path="/search/:keyword" element={<SearchPage />} />
      </Routes>
      <div className="fade-in-delay">
        <L2D></L2D>
      </div>
    </>
  )
}
