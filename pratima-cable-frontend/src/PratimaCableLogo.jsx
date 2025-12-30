const PratimaCableLogo = () => {
  return (
    <div className="flex items-center gap-4 group cursor-pointer select-none">
      
      {/* Cable Animation */}
      <div className="relative w-14 h-8">
        {/* Cable */}
        <div className="absolute top-1/2 left-0 w-full h-[3px] bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 rounded-full opacity-80" />

        {/* Moving Data Packets */}
        <span className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-cyan-300 rounded-full animate-data-flow shadow-lg"></span>
        <span className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full animate-data-flow-delayed shadow-lg"></span>

        {/* Cable Connector */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-5 bg-gray-300 rounded-sm"></div>
      </div>

      {/* Brand Text */}
      <div className="leading-tight">
        <div className="text-xl font-semibold tracking-wide">
          Pratima
          <span className="text-blue-400"> Cable</span>
        </div>
        <div className="text-[10px] text-gray-400 tracking-[0.25em]">
          FIBER • INTERNET • TV
        </div>
      </div>
    </div>
  )
}

export default PratimaCableLogo
