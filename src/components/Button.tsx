import { Loader2, type LucideIcon } from "lucide-react"
import { cn } from "../utils/cn"
import type { Theme } from "../context/ThemeContext"


type ButtonProps = {
    text?: string,
    variant?: "primary" | "secondary",
    theme?: Theme,
    className?: string,
    onClick?: () => void,
    disabled?: boolean,
    Icon? : LucideIcon,
    swapIconText?: boolean
    isLoading?: boolean
}


const Button = ({text,variant,theme,className,onClick,disabled,Icon,swapIconText,isLoading}: ButtonProps) => {
  return <button 
        type="button"
        className={cn("flex justify-center gap-2 items-center rounded-lg px-4 py-1 hover:opacity-80 hover:cursor-pointer bg-blue-400 text-white",{
            "bg-blue-400": variant === "primary",
            "bg-red-500": variant === "secondary",
            "bg-gray-200 text-black brightness-95": theme === "dark",
            "hover:opacity-100 hover:cursor-not-allowed" : disabled || isLoading,
        },
        className
        )}
        disabled = {disabled}
        onClick={onClick}
    >
        {isLoading? <Loader2 className="animate-spin"/> : !swapIconText && Icon && <Icon size={20}/>}
        {text}
        {isLoading && swapIconText? <Loader2 className="animate-spin"/> : swapIconText && Icon && <Icon size={20}/>}
    </button>
}

export default Button