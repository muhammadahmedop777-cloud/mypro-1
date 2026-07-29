import React from "react";

function Add() {
  let like = 11;
  const onUserClick = () => console.log("Clicked 😊");

  return (
    <div>
      <button onClick={() => { like++; console.log(like); }}>
        LIKE 👍
      </button>

      <h1>{like} 👍</h1>
      <h1>{like} 👍</h1>
    </div>
  );
}
export default Add;