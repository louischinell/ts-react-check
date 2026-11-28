import React, { Component } from 'react'; 

//interface
interface CounterState {
    count: number
}

//empty {} for no prop, and added interface CounterState for the state
class Counter extends Component<{}, CounterState> { 
state:CounterState = {
 count: 0
 }; 

 //adding void to the function
 increment = ():void => {
 this.setState({ count: this.state.count + 1 }); 
}; 

//React.ReactNode added to describe that render() returns something that 
//will be rendered by React

render(): React.ReactNode { 
return (
    <div> 
    <p>Count: {this.state.count}</p> 
    <button onClick={this.increment}>Increment</button> 
    </div>  )}


 } 
export default Counter;