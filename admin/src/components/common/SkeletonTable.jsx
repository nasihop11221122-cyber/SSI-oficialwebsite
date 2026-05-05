


const SkeletonTable = ({
    rows = 5,
    columns = 5,
    showHeader = true,
}) => {



    return (
        <div className="w-full p-6 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/60 shadow-inner">

            {/* Table Wrapper */}
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">

                    {/* Header Skeleton */}
                    {showHeader && (
                        <thead>
                            <tr className="border-b border-gray-200">
                                {Array.from({ length: columns }).map((_, i) => (
                                    <th key={i} className="p-4">
                                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                    )}

                    {/* Body Skeleton */}
                    <tbody>
                        {Array.from({ length: rows }).map((_, rowIndex) => (
                            <tr key={rowIndex} className="border-b border-gray-100">

                                {Array.from({ length: columns }).map((_, colIndex) => (
                                    <td key={colIndex} className="p-4">
                                        <div className="h-4 bg-gray-100 rounded animate-pulse w-full"></div>
                                    </td>
                                ))}

                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default SkeletonTable;