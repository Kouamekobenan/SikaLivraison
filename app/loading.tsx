export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FBF5E8]">
      <div className="w-10 h-10 border-4 border-[#FFA865] border-t-[#FA7410] rounded-full animate-spin mb-3" />
      <span className="text-xs font-bold text-[#5C5343]">Chargement FindLiv...</span>
    </div>
  );
}

