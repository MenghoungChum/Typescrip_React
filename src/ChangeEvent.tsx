import type { ChangeEvent } from "react"

const ChangeEvent = () => {
    function handleChange(e:ChangeEvent<HTMLInputElement>){
        console.log(e.target.value)
    }
  return (
    <div>
        <input type="text" onChange={handleChange}  />
    </div>
  )
}

export default ChangeEvent