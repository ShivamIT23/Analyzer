import Warning from "./Warning";
import { useState } from "react";

export default function TextArea({ value, action }) {
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    let newText = e.target.value;


    if (newText.includes("<script>")) {
      setErrorMsg("<script> tag");
      newText = newText.replace("<script>", "");
    } else if (newText.includes("@")) {
      setErrorMsg("@ symbol");
      newText = newText.replace("@", " ");
    } else {
      setErrorMsg("");
    }
    action(newText);
  }


  return (
    <div className="textarea">
      <textarea
        value={value}
        onChange={handleChange}
        placeholder="Enter your text"
        aria-label="Text to analyze for word and character count"
        spellCheck="false"
      />
      {errorMsg ? <Warning errMsg={errorMsg} /> : null}
    </div>
  );
}
