import type React from "react"

interface InputProps{
    type:string;
    text:string;
}

type InputRequireProps=React.ComponentProps<"input"> extends InputProps;

const RequireProps = ({type,text,...props}:InputRequireProps) => {
  return (
    <div>
        <input {...props} type={type} />
        <p>{text}</p>
    </div>
  )
}

export default RequireProps