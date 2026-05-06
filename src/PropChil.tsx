

interface PropChild{
    heading:string;
    children: React.ReactNode
}
const PropChil = ({heading,children}:PropChild) => {
  return (
    <div>
        <h2>{heading}</h2>
        {children}
    </div>
  )
}

export default PropChil