let arr=["Tanya","Riya","Manhar","Rohit"];
function RenderMap() {
  return (
    <ul>
        {arr.map((elem,index)=><li key={index}>{elem}</li>)}
    </ul>
  )
}

export default RenderMap
