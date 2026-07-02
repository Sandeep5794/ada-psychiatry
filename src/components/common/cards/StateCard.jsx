import Image from "next/image"

const StateCard = ({ state }) => {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative aspect-square w-full overflow-hidden rounded-t-full max-h-50 mb-3">
        <Image src={state.image.src} alt={state.image.alt} fill />
      </div>
      <p className="text-xl font-semibold font-display">{state.name}</p>
      <p className="text-sm text-muted-foreground">{state.appointmentType}</p>
    </div>
  )
}

export default StateCard