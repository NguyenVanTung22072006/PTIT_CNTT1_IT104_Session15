import { Component } from 'react'

interface EmailState {
  email: string;
}

export default class Bai1 extends Component<object, EmailState> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
    };
  }

  handleEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newEmail = { email: this.state.email };
    console.log(newEmail);
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <div>
          <h1>Form</h1>
        </div>
        <label>Email: </label>
        <input
          type="email"
          required
          value={this.state.email} 
          onChange={this.handleEmail}
          placeholder="Nhập email..."
        />
        <button type="submit">Submit</button>
      </form>
    );
  }
}
