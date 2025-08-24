import { Component } from "react";

interface ClockState {
  hour: number;
  minute: number;
  second: number;
}

export default class Bai7 extends Component<object, ClockState> {
  intervalId: number | null = null;
  state: ClockState = {
    hour: 0,
    minute: 0,
    second: 0,
  };

  updateTime = () => {
    const now = new Date();
    this.setState({
      hour: now.getHours(),
      minute: now.getMinutes(),
      second: now.getSeconds(),
    });
  };

  handleStart = () => {
    if (this.intervalId === null) {
      this.updateTime();
      this.intervalId = window.setInterval(this.updateTime, 1000);
    }
  };

  handleStop = () => {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  };

  componentWillUnmount() {
    this.handleStop();
  }

  render() {
    const { hour, minute, second } = this.state;
    return (
      <div>
        <h2>Thời gian hiện tại:</h2>
        <p>
          {hour.toString().padStart(2, "0")} :{" "}
          {minute.toString().padStart(2, "0")} :{" "}
          {second.toString().padStart(2, "0")}
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={this.handleStart}>Start</button>
          <button onClick={this.handleStop}>Stop</button>
        </div>
      </div>
    );
  }
}
