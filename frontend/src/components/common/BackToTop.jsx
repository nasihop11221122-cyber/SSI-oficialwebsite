import { ArrowUp } from "lucide-react";


export const BackToTop = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-18 right-18 p-4 rounded-lg
        w-12 h-12 border border-white/50
        grid justify-center items-center
        bg-primary text-text-primary
        transition-all duration-500
        text-text-ligth hover:border-secondary
         cursor-pointer
      "
        >
            <ArrowUp size={16} />
            {/* <ArrowUp size={16} /> */}
        </button>
    );
};