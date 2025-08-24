import { Component } from 'react'

export default class Bai5 extends Component {
  constructor(props: object) {
    super(props);
    this.state = {
      students: [
        { id: "SV001", name: "Nguyễn Văn A", dob: "21/12/2023", email: "nva@gmail.com", status: "active" },
        { id: "SV002", name: "Nguyễn Thị B", dob: "21/11/2022", email: "ntb@gmail.com", status: "inactive" },
      ],
    };
  }
  render() {
    return (
      <div>Bai5</div>
    )
  }
}
