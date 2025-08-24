import { Component } from "react";

interface RangeState {
  progress: number;
  submittedProgress: number | null;
}

export default class Bai4 extends Component<object, RangeState> {
  constructor(props: object) {
    super(props);
    this.state = {
      progress: 0, 
      submittedProgress: null,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: Number(event.target.value) });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedProgress: this.state.progress });
  };

  render() {
    return (
      <div>
        {this.state.submittedProgress !== null && (
          <h2>Tiến độ hoàn thành: {this.state.submittedProgress} %</h2>
        )}

        <form onSubmit={this.handleSubmit}>
          <label>
            Tiến độ hoàn thành: {this.state.progress} %
          </label>
          <br />
          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
