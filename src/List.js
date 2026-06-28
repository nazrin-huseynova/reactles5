import React, { useState } from "react";
import Question from "./Question";


export default function List({ add, myInput, question, completed, done, content}) {
  const [text, setText] = useState("");

  const handleInput = (e) => {
    setText(e.target.value);
  };

  const [isAdded, setAdded] = useState(false);
  const handleAdded = (e) => {
    if (text.trim() === "") return;
    add(text);
    setText("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <h2 style={{ color: "green" }}>Todo List</h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <section style={{ display: "flex", flexDirection: "row" }}>
          <input
            onChange={handleInput}
            name="text"
            value={text}
            request="true"
          ></input>

          <button
            onClick={handleAdded}
            type="button"
            style={{
              backgroundColor: "green",
              border: "1px solid green",
              width: 120,
            }}
          >
            <span
              style={{ color: "#fff", fontFamily: "sans-serif", fontSize: 25 }}
            >
              Add
            </span>
          </button>
        </section>
        <div
          style={{
            border: "1px solid lightGrey",
            width: 288,
            height: 420,
            position: "relative",
          }}
        >
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column"   
            }}
          >
            {myInput.map((i, index) => {
              return (
                <li
                  style={{
                    border: "3px solid lightPurple",
                    borderRadius: 8,
                    backgroundColor: "transparent",
                    display:"flex",
                    flexDirection:"row",
                    gap:10,
                    alignItems:"center",
                    ...(i.style || {})
                  }}
                  key={i.id}
                >
                  <img
                    style={{ border: "3px solid green", borderRadius: 15, padding:5, margin:5 }}
                    src="/material-symbols--done.svg"
                    alt="done"
                    width={15}
                    height={15}
                    onClick={()=> {done(i.id)}}
                  />

                  <span> {i.text}</span>
                
                  <img
                    style={{ border: "3px solid red", borderRadius: 15, padding:5, margin: 5}}
                    src="/fxemoji--crossmark.svg"
                    alt="cross mark"
                    width={15}
                    height={15}
                    onClick={() => {question({ id: i.id,isShown: true}); content(i.text)}}
                  />

                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
