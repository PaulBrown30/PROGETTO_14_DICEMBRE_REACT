import type { LucideIcon } from "lucide-react"
import FormErrorList from "./FormErrorLIst"
import type { Theme } from "../context/ThemeContext"
import { cn } from "../utils/cn"


type FormInputAndErrorsProps = {
    text: string,
    value: string | number,
    Icon : LucideIcon,
    onClick: (e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void,
    errors: string[],
    theme : Theme
}




const FormInputAndErrors = ({text,value,Icon,onClick,errors,theme}:FormInputAndErrorsProps) => {
  return <>
    {/*Input Budget*/} 
    <div className={cn("flex gap-2 p-2 border border-gray-300 hover:brightness-80 focus-within:brightness-80",{
        "text-gray-200 hover:brightness-70 focus-within:brightness-70" : theme == "dark"
    })}>
        <Icon/>
        <p className="border-r border-gray-300 pr-2 w-15">{text}</p>
        <input 
            type={typeof value == "number"? "number" : "text" }
            placeholder={text + "..."}
            className="focus:outline-none w-60"
            value={value}
            onChange={(e) => {onClick(e)}}
        />
    </div>

    {/*Errori Input Budget*/}
    {errors.length? 
        <FormErrorList
            errorsList={errors}
        />
    : ""}
  </>
}

export default FormInputAndErrors