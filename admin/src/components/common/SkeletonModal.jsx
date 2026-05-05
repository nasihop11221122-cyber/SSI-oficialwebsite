

const SkeletonModal = ({
    count = 6,
    className = "",
    gridCols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
}) => {


    return (
        <div className={`w-full p-6 ${className}`}>
            <div className={`grid ${gridCols} gap-6`}>
                {Array.from({ length: count }).map((_, index) => (
                    <div
                        key={index}
                        className="bg-white/60 rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse h-56 flex flex-col justify-between"
                    >
                        {/* Top Section */}
                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-gray-200 rounded-full"></div>

                            <div className="space-y-2 flex-1">
                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="space-y-3 mt-6">
                            <div className="h-3 bg-gray-100 rounded w-full"></div>
                            <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkeletonModal;