import "./App.css";
import { useState } from "react";
import ButtonComponent from "./ButtonComponent";
import InputComponent from "./InputComponent";
import { v4 as uuidv4 } from "uuid";
import ClassComponent from "./classComponent";

function App() {
  const [toDos, setToDo] = useState([
    { id: 1, name: "Learn React" },
    { id: 2, name: "Learn React Native" },
    { id: 3, name: "Learn Node.js" },
  ]);
  const [inputValue, setInputValue] = useState("");

  const buttonOnClickHandler = () => {
    setToDo([...toDos, { id: uuidv4(), name: inputValue }]);
    setInputValue("");
  };

  const deleteButtonHandler = (id) => {
    setToDo(toDos.filter((element) => element.id !== id));
  };

  const onEnterClick = (e) => {
    if (e.key === "Enter") {
      setToDo([...toDos, { id: uuidv4(), name: inputValue }]);
      setInputValue("");
    }
  };

  return (
    // <div className="App">
    //   <h1>Welcome to To Do App!</h1>
    //   <div className="app_container">
    //     <div className="app_input">
    //       <InputComponent
    //         value={inputValue}
    //         onChange={setInputValue}
    //         onEnterClick={onEnterClick}
    //       />
    //     </div>
    //     <ButtonComponent onClick={buttonOnClickHandler} />
    //     <ul>
    //       {toDos.map((element) => (
    //         <li key={element.id} className="app_list">
    //           <p>{element.name}</p>
    //           <button
    //             className="button_delete"
    //             type="button"
    //             aria-label="Delete"
    //             title="Delete"
    //             onClick={() => deleteButtonHandler(element.id)}
    //           >
    //             <svg
    //               viewBox="0 0 20 20"
    //               width="18"
    //               height="18"
    //               fill="none"
    //               xmlns="http://www.w3.org/2000/svg"
    //               aria-hidden="true"
    //               focusable="false"
    //             >
    //               <path
    //                 d="M6 6L14 14M14 6L6 14"
    //                 stroke="currentColor"
    //                 strokeWidth="2"
    //                 strokeLinecap="round"
    //               />
    //             </svg>
    //           </button>
    //         </li>
    //       ))}
    //     </ul>
    //     <h2>Number of To Dos: {toDos.length}</h2>
    //   </div>
    // </div>
    <>
      <ClassComponent />
    </>
  );
}

export default App;
