const InfoCard = ({
  title,
  value,
}: {
  title: string
  value: string | number
}) => {
  return (
    <div className="rounded-xl bg-white/10 p-4 backdrop-blur-md">
      <div className="text-sm text-gray-300">{title}</div>
      <div className="mt-2 text-lg font-bold text-white">{value}</div>
    </div>
  )
}

export default InfoCard
