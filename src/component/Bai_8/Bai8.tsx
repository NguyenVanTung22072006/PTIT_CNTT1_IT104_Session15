import { Component } from "react";

interface CounterState {
  count: number;
}

export default class Counter extends Component<object, CounterState> {
  intervalId: number | null = null;

  state: CounterState = {
    count: 0,
  };
  componentDidMount() {
    this.intervalId = window.setInterval(() => {
      this.setState((prevState) => ({
        count: (prevState.count + 1) % 11, 
      }));
    }, 1000);
  }
  componentWillUnmount() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
    }
  }

  render() {
    return (
      <div>
        <h2>Dem tu dong:</h2>
        <p>{this.state.count}</p>
      </div>
    );
  }
}
