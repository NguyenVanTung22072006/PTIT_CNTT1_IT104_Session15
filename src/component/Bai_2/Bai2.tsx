import { Component } from "react";

interface ColorState {
  color: string;
  submittedColor: string | null;
}

export default class Bai2 extends Component<object, ColorState> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: "#000000",
      submittedColor: null,
    };
  }
  handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: event.target.value });
  };
  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    return (
      <div>
        {this.state.submittedColor && (
          <h2>
            Color: <span style={{ color: this.state.submittedColor }}>
              {this.state.submittedColor}
            </span>
          </h2>
        )}

        <form onSubmit={this.handleSubmit}>
          <h1>Form</h1>
          <label>Chọn màu: </label>
          <input
            type="color"
            value={this.state.color}
            onChange={this.handleColorChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
