import { useState } from "react";
import TestInput from "./TestInput";

function Test() {
  const [value, setValue] = useState("");

  const callback = (e) => {
    console.log(e.target.value);
  };

  return <TestInput onChange={callback} />;
}

export default Test;
