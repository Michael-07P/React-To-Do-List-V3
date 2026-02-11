import React, { Component } from "react";
import { v4 as uuidv4 } from "uuid";

export default class classComponent extends Component {
  state = {
    toDos: [],
    input: "",
  };

  componentDidMount() {
    const localStorageToDos = localStorage.getItem("toDos");
    if (localStorageToDos) {
      this.setState({ toDos: JSON.parse(localStorageToDos) });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.toDos !== this.state.toDos) {
      localStorage.setItem("toDos", JSON.stringify(this.state.toDos));
    }
  }

  inputHandler = (e) => {
    this.setState({ input: e.target.value });
  };

  buttonHandler = () => {
    this.setState({
      toDos: [...this.state.toDos, { id: uuidv4(), name: this.state.input }],
    });
    this.setState({ input: "" });
  };

  deleteButtonHandler = (id) => {
    this.setState({
      toDos: this.state.toDos.filter((element) => element.id !== id),
    });
  };

  render() {
    return (
      <div>
        <h1>To Do List</h1>
        <input
          type="text"
          value={this.state.input}
          onChange={this.inputHandler}
        />
        <button onClick={this.buttonHandler}>Add</button>
        <ul>
          {this.state.toDos.map((element) => (
            <li key={element.id}>
              <p>{element.name}</p>
              <button onClick={() => this.deleteButtonHandler(element.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
