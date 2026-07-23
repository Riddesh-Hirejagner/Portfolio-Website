function Stats() {
  return (
    <div className="flex items-center gap-8 md:gap-12">
      <div className="flex flex-col">
        <h3 className="text-violet-500 text-4xl md:text-[42px] font-bold mb-1">10+</h3>
        <p className="text-gray-400 text-[13px] md:text-[14px]">CAD Projects</p>
      </div>
      
      {/* Divider */}
      <div className="w-px h-12 bg-white/10"></div>
      
      <div className="flex flex-col">
        <h3 className="text-violet-500 text-4xl md:text-[42px] font-bold mb-1">8+</h3>
        <p className="text-gray-400 text-[13px] md:text-[14px]">Certificates</p>
      </div>
      
      {/* Divider */}
      <div className="w-px h-12 bg-white/10"></div>
      
      <div className="flex flex-col">
        <h3 className="text-violet-500 text-4xl md:text-[42px] font-bold mb-1">2</h3>
        <p className="text-gray-400 text-[13px] md:text-[14px]">Internships</p>
      </div>
    </div>
  );
}

export default Stats;