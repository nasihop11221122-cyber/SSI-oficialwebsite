import { motion } from "framer-motion";

const Button2 = ({
  title,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative
        overflow-hidden
        px-8
        py-3
        rounded-full
        font-semibold
        text-[#0C447C]
        bg-[#E6F1FB]
        border border-[#85B7EB]
        shadow-md
        transition-all
        duration-300
        group
        disabled:opacity-50
        disabled:cursor-not-allowed

        hover:bg-blue-950
        hover:text-white
        hover:border-[#185FA5]
        hover:shadow-[0_4px_20px_rgba(24,95,165,0.35)]

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#378ADD]
        focus-visible:ring-offset-2

        ${className}
      `}
    >
      {/* Shine sweep on hover */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-300
          bg-gradient-to-r
          from-transparent
          via-white/10
          to-transparent
          -skew-x-12
          translate-x-[-100%]
          group-hover:translate-x-[200%]
        "
        style={{ transition: "opacity 0.3s, transform 0.6s" }}
      />

      <span className="relative z-10 tracking-wide">
        {title}
      </span>
    </motion.button>
  );
};

export default Button2;