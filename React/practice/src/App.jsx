import ClassComponent from "./Components/ClassComponent"
import CreateElement from "./Components/CreateElement"
import EventHandle from "./Components/EventHandle"
import LearnComponent from "./Components/LearnComponent"
import Props from "./Components/Props"
import RenderMap from "./Components/RenderMap"

function App() {
  function handleClick() {
    alert("click has been Handled");
  }

  return (
    <>
    <h1>This is a Parent Component</h1>
    <LearnComponent/>
    <ClassComponent/>
    <CreateElement/>
    {/* Example of Props in React */}
    <Props caption="Click me" name="John"/>
    {/* Event Handler in react */}
    <EventHandle onClick={handleClick}/>
    {/* use map to render element in React */}
    <RenderMap/>
    </>
  )
}

export default App
