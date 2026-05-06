import type React from "react"
import Button5 from "./Button5"
import PropChil from "./PropChil"
import SpreadProps from "./SpreadProps"
import RequireProps from "./RequireProps"
// import ChangeEvent from "./ChangeEvent"

const App = () => {
  function enventHandle(e:React.MouseEvent<HTMLButtonElement>){
    console.log(e)
  }
  return (
    <div>
      <Button5 eventHandler={enventHandle}/>
      {/* <ChangeEvent/> */}
      <PropChil heading="This is heading tag">
        Hello world
        <h3>This is heading3</h3>
      </PropChil>

      <SpreadProps type="email" />


      <RequireProps/>
      

  
    </div>
  )
}

export default App