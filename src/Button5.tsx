import type React from "react";

interface PropsButton{
    eventHandler: (e:React.MouseEvent<HTMLButtonElement>)=>void;
}


const Button5 = ({eventHandler}:PropsButton) => {
  return (
    <div>
        <button onClick={eventHandler}>Click</button>
    </div>
  )
}

export default Button5