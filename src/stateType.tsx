import React, { useState } from 'react'

const stateType = () => {
    const [nums,setNums]=useState<number| string>(0)
    function handleClick(){
        setNums("")
    }
  return (
    <div>
        <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default stateType