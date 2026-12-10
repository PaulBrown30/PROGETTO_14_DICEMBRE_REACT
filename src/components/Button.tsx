import type { Icon, LucideIcon } from "lucide-react"
import { cn } from "../utils/cn"


type ButtonProps = {
    text?: string,
    variant?: "primary" | "secondary",
    className?: string,
    onClick?: () => void,
    disabled?: boolean,
    Icon? : LucideIcon,
    swapIconText?: boolean
}


const Button = ({text,variant,className,onClick,disabled,Icon,swapIconText}: ButtonProps) => {
  return <button 
        type="button"
        className={cn("flex justify-center gap-2 items-center rounded-lg px-4 py-1 hover:opacity-80 hover:cursor-pointer bg-blue-400 text-white",{
            "bg-blue-400": variant === "primary",
            "bg-red-500": variant === "secondary",
            "hover:opacity-100 hover:cursor-not-allowed" : disabled,
        },
        className
        )}
        disabled = {disabled}
        onClick={onClick}
    >
        {!swapIconText && Icon && <Icon size={20}/>}
        {text}
        {swapIconText && Icon && <Icon size={20}/>}
    </button>
}

export default Button