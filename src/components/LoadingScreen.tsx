import loadingLogo from "../assets/3.png";

const LoadingScreen = () => {
  const imgElement = new Image();
  imgElement.src = loadingLogo;
  return (  
    <div className="flex min-h-screen items-center justify-center bg-loading-background">
      <div className="flex flex-col items-center gap-0">
        {/* Logo */}
        <div className="w-40 h-40 md:w-48 md:h-48">
          <img
            src={loadingLogo}
            alt="Loading"
            className="w-full h-full object-contain"
            loading="eager"
            decoding="sync"
          />
        </div>

        {/* Animated dots */}
        <div className="flex items-center justify-center gap-2 -mt-3">
          <div className="w-3 h-3 bg-loading-dot rounded-full animate-wave"></div>
          <div className="w-3 h-3 bg-loading-dot rounded-full animate-wave-delay-1"></div>
          <div className="w-3 h-3 bg-loading-dot rounded-full animate-wave-delay-2"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
