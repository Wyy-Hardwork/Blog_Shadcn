import { init } from "l2d"
import { useEffect, useRef, useState, useCallback } from "react"
import { BlurFade } from "./ui/blur-fade"

const L2D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [showTalk, setShowTalk] = useState<boolean>(false)
  const [talk, setTalk] = useState<string>("")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [inputValue, setInputValue] = useState<string>("")
  const [isVisible, setIsVisible] = useState<boolean>(true) // 控制角色是否可见

  const l2dRef = useRef<ReturnType<typeof init> | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  // 对话历史（支持上下文）
  const messagesRef = useRef<Array<{ role: string; content: string }>>([
    {
      role: "system",
      content:
        "你是一个可爱的,Xiaoshi's bookshelf(消失的书架,消失是站长,但是不要句句不离消失,你应该让现在的用户感到高兴)这个轻小说网站的看板娘,名叫Neuro,性格活泼开朗,说话简短有趣",
    },
  ])

  const changeShowTalk = () => {
    setShowTalk(!showTalk)
  }

  // 让看板娘说话并自动播放口型动画
  const speak = (text: string) => {
    setTalk(text)
    // 播放说话动画
    l2dRef.current?.playMotion("TapBody")

    // 3秒后清空文字（可选）
    setTimeout(() => {
      if (talk === text) {
        // 不清空，保留最后一句
      }
    }, 3000)
  }

  // 发送消息到AI
  const sendMessage = useCallback(
    async (userMessage: string) => {
      if (!userMessage.trim() || isLoading) return

      // 添加用户消息到历史
      messagesRef.current.push({ role: "user", content: userMessage })

      // 显示"正在思考..."
      setIsLoading(true)
      speak("嗯...让我想想")

      // 创建新的AbortController
      abortControllerRef.current = new AbortController()

      try {
        const response = await fetch("/base/chat/stream", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: messagesRef.current,
            model: "Pro/zai-org/GLM-4.7",
            temperature: 0.8,
            max_tokens: 500,
            stream: true,
          }),
          signal: abortControllerRef.current.signal,
        })

        const reader = response.body?.getReader()
        const decoder = new TextDecoder()
        let fullContent = ""

        // 先清空气泡，准备逐字显示
        setTalk("")

        while (reader) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split("\n")

          for (const line of lines) {
            if (line.startsWith("data: ") && line !== "data: [DONE]") {
              try {
                const data = JSON.parse(line.slice(6))
                const content = data.choices[0]?.delta?.content || ""
                fullContent += content
                // 逐字更新气泡
                setTalk(fullContent)
              } catch (e) {
                // 忽略解析错误
              }
            }
          }
        }

        // 将AI回复添加到历史
        if (fullContent) {
          messagesRef.current.push({ role: "assistant", content: fullContent })
        }
      } catch (error: any) {
        if (error.name === "AbortError") {
          console.log("请求已取消")
          speak("好的，不说了")
        } else {
          console.error("AI请求失败:", error)
          speak("哎呀，网络出了点问题...")
        }
      } finally {
        setIsLoading(false)
        abortControllerRef.current = null
      }
    },
    [isLoading]
  )

  // 处理输入框提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue)
      setInputValue("")
    }
  }

  // 处理按键
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      handleSubmit(e)
    }
  }

  // 停止生成
  const stopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      setIsLoading(false)
    }
  }

  // 清空对话历史
  const clearHistory = () => {
    messagesRef.current = [
      {
        role: "system",
        content:
          "你是一个可爱的,Xiaoshi's bookshelf(消失的书架,消失是站长,但是不要句句不离消失,你应该让现在的用户感到高兴)这个轻小说网站的看板娘,名叫Neuro,性格活泼开朗,说话简短有趣",
      },
    ]
    speak("好啦，我忘记刚才的话了")
  }

  useEffect(() => {
    const loadModel = async () => {
      if (!canvasRef.current) return

      l2dRef.current = init(canvasRef.current)

      await l2dRef.current.load({
        path: "https://model.hacxy.cn/Hiyori/Hiyori.model3.json",
      })

      console.log(l2dRef.current.getMotions())
      console.log("Express", l2dRef.current.getExpressions())

      // 模型加载完成后的欢迎语
      setTimeout(() => {
        speak("你好呀！我是Neuro，来聊聊天吧~")
      }, 500)
    }

    setTimeout(() => {
      loadModel()
    }, 3000)

    return () => {
      l2dRef.current?.on("destroy", () => {
        console.log("模型已销毁，WebGL 资源已释放")
      })
      // 取消进行中的请求
      abortControllerRef.current?.abort()
    }
  }, [])

  const toggleVisibility = () => {
    setIsVisible(!isVisible)
  }

  return (
    <>
      {/* 隐藏/显示按钮 - 固定在左上角 */}
      <button
        onClick={toggleVisibility}
        className={`fixed bottom-0 z-0 rounded-full bg-gray-800/80 px-3 py-2 text-white backdrop-blur-sm transition-all duration-600 hover:scale-105 hover:bg-gray-800 active:scale-95 ${
          isVisible ? "right-41 xl:right-76" : "right-0"
        }`}
        style={{
          bottom: "20px", // 调整按钮的垂直位置
        }}
        title={isVisible ? "隐藏看板娘" : "显示看板娘"}
      >
        {isVisible ? (
          // 眼睛图标 - 表示可见
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        ) : (
          // 眼睛闭合图标 - 表示隐藏
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
            />
          </svg>
        )}
      </button>
      {/* 主容器 - 控制显示/隐藏动画 */}
      <div
        className={`fixed right-0 bottom-0 z-100 flex flex-col items-end transition-all duration-500 ease-in-out ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* 对话气泡 - 宽度与canvas保持一致 */}
        <BlurFade delay={0.8} className="w-40 xl:w-75">
          <div
            className={`rounded-xl border border-gray-300 bg-white px-4 py-2 transition-all duration-300 ${
              showTalk ? "opacity-100" : "opacity-0"
            } ${isLoading ? "animate-pulse" : ""}`}
          >
            {/* 限制最大高度，超出滚动 */}
            <div className="text-sm break-words xl:text-base">
              {talk || (isLoading ? "..." : "点我聊天~")}
            </div>
          </div>
        </BlurFade>

        {/* Live2D画布 */}
        <canvas
          ref={canvasRef}
          className="h-50 w-40 xl:h-100 xl:w-75"
          onClick={changeShowTalk}
        />

        {/* 输入框区域 - 宽度与canvas保持一致 */}
        <div
          className={`absolute bottom-0 w-40 transition-all duration-300 xl:w-75 ${
            showTalk ? "opacity-100" : "opacity-0"
          }`}
        >
          <BlurFade
            delay={0.8}
            className="rounded-xl bg-white/10 backdrop-blur-md"
          >
            <div className="p-3 xl:p-4">
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isLoading ? "少女祈祷中..." : "要聊聊天吗?"}
                  disabled={isLoading}
                  className="w-full rounded-full bg-white/10 px-3 py-1.5 text-sm backdrop-blur-sm transition-all outline-none focus:bg-white focus:text-black disabled:opacity-50 xl:px-4 xl:py-2 xl:text-base"
                />
                <div className="flex justify-between gap-1 xl:gap-2">
                  {isLoading && (
                    <button
                      type="button"
                      onClick={stopGeneration}
                      className="rounded-full bg-red-500/80 px-2 py-1 text-xs text-white backdrop-blur-sm transition-all hover:bg-red-500 xl:px-4 xl:py-2 xl:text-sm"
                    >
                      停止
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    className="flex-1 rounded-full bg-blue-500/80 px-2 py-1 text-xs text-white backdrop-blur-sm transition-all hover:bg-blue-500 disabled:opacity-50 xl:px-4 xl:py-2 xl:text-sm"
                  >
                    发送
                  </button>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="flex-1 rounded-full bg-gray-500/80 px-2 py-1 text-xs text-white backdrop-blur-sm transition-all hover:bg-gray-500 disabled:opacity-50 xl:px-4 xl:py-2 xl:text-sm"
                    title="清空对话记录"
                  >
                    清空
                  </button>
                </div>
              </form>
            </div>
          </BlurFade>
        </div>
      </div>
    </>
  )
}

export default L2D
