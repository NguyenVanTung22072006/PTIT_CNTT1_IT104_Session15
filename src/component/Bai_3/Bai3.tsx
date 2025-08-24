import { Component } from "react";

interface DateState {
  birthday: string;
  submittedDate: string | null;
}

export default class Bai3 extends Component<object, DateState> {
  constructor(props: object) {
    super(props);
    this.state = {
      birthday: "",
      submittedDate: null,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedDate: this.state.birthday });
  };

  render() {
    return (
      <div>
        {this.state.submittedDate && (
          <h2>Ngày sinh: {this.state.submittedDate}</h2>
        )}

        <form onSubmit={this.handleSubmit}>
          <label>Ngày sinh: </label>
          <input
            type="date"
            value={this.state.birthday}
            onChange={this.handleChange}
            required
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
