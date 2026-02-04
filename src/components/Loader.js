export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[200px] w-full h-full">
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-t-4 border-b-4 border-green-500 animate-spin"></div>
        <div className="absolute top-0 left-0 h-12 w-12 rounded-full border-t-4 border-b-4 border-purple-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
      </div>
    </div>
  );
}

export function PageLoader() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Loader />
        </div>
    )
}
