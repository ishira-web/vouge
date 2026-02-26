export default function Hero() {
  return (
    <div className="w-full min-h-screen relative flex-1 flex flex-col items-center justify-center text-white select-none overflow-hidden rounded-b-[2rem]">

      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/bg_compressed.webm" type="video/webm" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <p className="text-xs font-jura tracking-[0.5em] uppercase text-gray-300 mb-6">
          Est. 2019
        </p>
        <h1 className="text-[10vw] font-bold font-funnel-sans tracking-[0.12em] text-center uppercase leading-none text-white">
          Vogue Software
        </h1>
        <p className="mt-6 text-sm font-jura tracking-[0.35em] uppercase text-gray-300">
          TECHNOLOGY · ARTIFICIAL INTELLIGENCE · CYBERSECURITY
        </p>
        <div className="mt-16 w-px h-16 bg-gradient-to-b from-gray-400 to-transparent" />
      </div>
    </div>
  )
}