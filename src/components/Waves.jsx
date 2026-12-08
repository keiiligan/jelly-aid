function Waves() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-white md:h-full" />
      <img
        src="/pictures/waves.png"
        alt=""
        className="absolute inset-x-0 top-48 h-50 w-full max-md:mask-b-from-60% md:top-24 md:h-[calc(100%-6rem)]"
      />
    </div>
  );
}

export default Waves;
