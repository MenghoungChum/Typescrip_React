// interface InputTypeProps{
//     type:string;
//     autoFocus: boolean
// }

import React from "react"
type InputTypeProps=React.ComponentProps<"input"> &{
    type:string
}

const SpreadProps = ({type,...props}: InputTypeProps) => {
  return (
    <div>
        <input {...props}/>
    </div>
  )
}

export default SpreadProps