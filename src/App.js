import React, { useState } from "react";
import List from "./List";
import Question from "./Question";

function App() {
  const [input, setInput] = useState([
    {
      id: Date.now(),
      text: "Write Code",
    },
  ]);

  const handleAddButton = (inputText) => {
    const newTodo = {
      id: Date.now(),
      text: inputText,
    };
    setInput([...input, newTodo]);
  };
  const [text, setText] = useState('');
  const sendText = (content) => {
   setText(content);
  }
  const [showQuestion, setShowQuestion] = useState({ id: 0, isShown: false });

  const [isClarified, setClarified] = useState(false);

  const handleYesButton = () => {
    setClarified(true);
    const updatedList = input.filter((item) => item.id != showQuestion.id);
    setInput(updatedList);
    setShowQuestion({ id: 0, isShown: false });
  };

  const handleNoButton = () => {
    setShowQuestion({ id: 0, isShown: false });
  };
  const [isDone, setDone] = useState({ id: 0, isCompleted: false });
  const handleDoneButton = (todoId) => {
    setDone({ id: todoId, isCompleted: true });

    const updatedList = input.map((item) => {
      if (item.id == todoId) {
        return {
          ...item,
          style: {
            textDecoration: "line-through",
            color: "gray",
          },
        };
      }
      return item;
    });

    setInput(updatedList);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        marginLeft: "20%",
        marginTop: "5%",
        gap: "10%",
      }}
    >
      <List
        done={handleDoneButton}
        add={handleAddButton}
        myInput={input}
        question={setShowQuestion}
        completed={handleDoneButton}
        content={sendText}
      />
      {showQuestion.isShown && (
        <Question yesButton={handleYesButton} noButton={handleNoButton}  text={text}/>
      )}
    </div>
  );
}

export default App;
