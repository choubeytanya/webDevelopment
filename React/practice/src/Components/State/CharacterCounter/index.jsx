import react from "react";
import "./style.css";

class CharacterCounter extends react.Component {
  constructor() {
    super();
    this.state = {text:"",count:0};
  }

  HandleKeyDown = (e) => {
    const value = e.target.value;
    this.setState({ 
        text:value,
        count: value.length
    });
  };
  render() {
    return (
      <div className="counterContainer">
        <h1 className="counterTitle">Character Counter</h1>
        <div className="counterBox">
          <textarea
            className="counterInput"
            onChange={this.HandleKeyDown}
            maxLength={200}
          />
          <p className="counterText">{this.state.count}/200</p>
        </div>
      </div>
    );
  }
}

export default CharacterCounter;
