import React from "react";
import {useState} from 'react';

export default function Question({ text, yesButton, noButton}) {

  return (
    <div style={{border:"3px solid red", borderRadius:8, display:"inline-block", padding:40}}>
      <h3 style={{color:"red"}}>Are you sure to delete "{text}" ?</h3>
      <section style={{display:"flex", gap: 10}}>
      <button onClick={yesButton} type="submit"  style={{border:"3px solid red", borderRadius:8, backgroundColor: "transparent"}}>
        <span style={{color:"red", fontSize:26, padding:10}}>Yes</span>
      </button>
     
      <button onClick={noButton} type="submit"  style={{border:"3px solid green", borderRadius:8,  backgroundColor: "transparent"}}>
        <span style={{color:"green", fontSize:26, padding:10}}>No</span>
      </button>
      </section>
    </div>
  );
}
