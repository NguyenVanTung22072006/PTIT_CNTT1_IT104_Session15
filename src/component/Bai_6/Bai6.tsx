import { Component } from "react";

export default class Bai6 extends Component {
  state = {
    posts: [
      { id: 1, title: "Tại sao nên học ReactJS", content: "Học ReactJS để đi làm", author: "David" },
      { id: 2, title: "Props trong ReactJS", content: "Props giúp truyền dữ liệu từ cha xuống con", author: "Linda" },
      { id: 3, title: "State trong ReactJS là gì?", content: "State giúp lưu trữ trạng thái trong component", author: "David" },
    ],
  };

  render() {
    return (
      <div style={{ margin: "20px" }}>
        <h1>Danh sách bài viết</h1>
        {this.state.posts.map((post) => (
          <div
            key={post.id}
            style={{ borderBottom: "1px solid #ccc", marginBottom: "10px", paddingBottom: "10px" }}
          >
            <p><b>Id:</b> {post.id}</p>
            <p><b>Title:</b> {post.title}</p>
            <p><b>Content:</b> {post.content}</p>
            <p><b>Author:</b> {post.author}</p>
          </div>
        ))}
      </div>
    );
  }
}
