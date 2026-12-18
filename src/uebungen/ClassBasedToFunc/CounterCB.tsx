import React from "react";

class Counter extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0
        };
    }
//setState() führt auf oberster Ebene die bestehenden und neuen State-Eigenschaften zusammen (Shallow Merge).
    increment = () => {
        this.setState(prevState => ({
            count: prevState.count + 1
        }));
        console.log("count in increment", this.state)
    };

    decrement = () => {
        this.setState(prevState => ({
            count: prevState.count - 1
        }));
    };

    reset = () => {
        this.setState({ count: 0 });
    };

    render() {
        return (
            <div>
                <h2>Counter: {this.state.count}</h2>

                <button onClick={this.increment}>+1</button>
                <button onClick={this.decrement}>-1</button>
                <button onClick={this.reset}>Reset</button>
            </div>
        );
    }
}

export default Counter;