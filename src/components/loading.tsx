import "./loading.less"

const Loading = () => {
  const letters = ["L", "O", "A", "D", "I", "N", "G", ".", ".", "."]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="flex space-x-2">
        {letters.map((letter, idx) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 0.1}s` }}
            className="animate-wavy relative inline-block text-4xl font-bold text-white"
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Loading
