import { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Khiladi");

  function ChangeName() {
    setName("Khilada");
  }

  return (
    <div>
      <h1>{name}</h1>
      <button onClick={ChangeName}>Change the name</button>
    </div>
  );
}

export default MyComponent;
