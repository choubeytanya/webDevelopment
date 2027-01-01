import React from "react";
import './Style.css';
class ClassState extends React.Component {
    constructor() {
        super();
        this.state={count:0};
    }

    Increment=()=>{
        this.setState({count:this.state.count+1});
    }

    render() {
        return(
            <div className="CounterContainer">
                <h1 className="CounterTitle">Welcome to the Class State Component</h1>
                <p className="CounterValue">clicked {this.state.count} times</p>
                <button onClick={this.Increment} className="CounterButton">Click me</button>
            </div>
        )
    }
}


export default ClassState;