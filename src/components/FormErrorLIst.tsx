
type FormErrorProps = {
    errorsList: string[]
}

const FormErrorList = ({errorsList}: FormErrorProps) => {
  return <>
    <div className="w-full flex flex-col ">
        {errorsList.map(error => 
        <p
          className="text-red-600 text-[14px] px-2"
          key={error}
        >
          {"- " +  error}
        </p>)}
    </div>
  </>
}

export default FormErrorList