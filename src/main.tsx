import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
// Lenis阻尼感
import Lenis from "lenis"
const lenis = new Lenis({
  autoRaf: true,
})

// Listen for the scroll event and log the event data
lenis.on("scroll", (e) => {
  console.log(e)
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
