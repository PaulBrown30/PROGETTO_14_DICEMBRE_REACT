import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from "react"


export type Theme = "light" | "dark"

type ThemeContextType = {
    theme: Theme,
    setTheme: Dispatch<SetStateAction<Theme>>
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

type ThemeProviderProps = {
    children: ReactNode;
}


export const ThemeProvider = ({children}:ThemeProviderProps) => {

    const localTheme = localStorage.getItem("theme")


    const [theme,setTheme] = useState<Theme>(localTheme == "dark"? "dark" : "light")

    return(
        <ThemeContext value={{theme,setTheme}}> 
            {children}
        </ThemeContext>   
    )
}


export function useTheme(){
    const context = use(ThemeContext);

    if(!context){
        throw new Error("use song deve essere usato da un componente all interno di <ThemeProvider/>")
    }
    return context;
}