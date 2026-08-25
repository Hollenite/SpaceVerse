export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center px-6">
        <img
          src="/logo/spaceverse-lockup.png"
          alt="SPACEVERSE"
          className="w-56 h-56 md:w-64 md:h-64 aspect-square mx-auto mb-6 select-none pointer-events-none object-contain"
          draggable={false}
        />

        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4" />

        <p className="text-white text-xl">Loading Galaxy...</p>
        <p className="text-gray-400 text-lg mt-2">
          Generating stars and cosmic structures
        </p>
      </div>
    </div>
  );
}
