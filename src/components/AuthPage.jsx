function AuthPage({ mobileTitle, intro, onBack, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white md:items-center md:justify-center md:bg-jelly-light md:p-10">
      <div className="flex w-full max-w-273 flex-1 flex-col md:flex-none md:flex-row md:shadow-xl">
        <div className="relative md:w-[48%] md:bg-[url(/pictures/jellyfish.png)] md:bg-cover md:bg-center">
          <button
            type="button"
            onClick={onBack}
            className="absolute top-5 left-5 cursor-pointer font-logo text-xl text-jelly-navy md:top-8 md:left-8 md:text-2xl md:text-white"
          >
            &lt;&lt; Back
          </button>
          <p className="pt-12 text-center font-logo text-4xl text-jelly-indigo md:absolute md:inset-x-0 md:bottom-5 md:pt-0 md:text-jelly-logo">
            JELLY-AID
          </p>
          <img
            src="/pictures/jelly-pastel.png"
            alt=""
            className="mx-auto -my-8 h-44 md:hidden"
          />
        </div>

        <div className="flex-1 rounded-t-[60px] bg-jelly-light px-7 py-8 md:rounded-none md:bg-white md:px-12">
          <h1 className="text-center text-2xl font-bold text-jelly-navy md:hidden">
            {mobileTitle}
          </h1>
          <div className="hidden text-center md:block">
            <img
              src="/pictures/jelly-pastel.png"
              alt=""
              className="mx-auto -mt-12 -mb-8 h-40"
            />
            <h1 className="font-logo text-4xl">
              Welcome to{" "}
              <span className="whitespace-nowrap text-jelly-indigo">
                JELLY-AID !
              </span>
            </h1>
            <p className="text-sm font-bold text-jelly-navy">{intro}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
