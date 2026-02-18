import React, { useRef, useState } from "react";
import {callGemini} from "../redux/localStorageHelper"


const InputBox = ({chatWindowKliyeData}) => {

  const [userText, setUserText] = useState("");

  const textareaHeight = useRef(null);



  const handleHeightAndUserText = (e) => {
    const textarea = textareaHeight.current;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px"

    setUserText(e.target.value)
  }


  //user ka text gemini ko bhejna and gemini ka answer ko console krna
  const sendAsk = async()=>{
    if(!userText.trim()) return;

    console.log(userText)

    const aiAnswer = await callGemini(userText)
    chatWindowKliyeData(userText, aiAnswer)

    setUserText("");
    textareaHeight.current.style.height = "auto";
  }
  


  return (

    <div className="bg-zinc-700 w-2/3 mx-auto rounded-3xl p-1 mb-5 flex justify-between items-start break-words relative">
      <textarea
        style={{
          maxHeight: "200px",
          lineHeight: "1.5",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
        value={userText}
        ref={textareaHeight}
        onChange={handleHeightAndUserText}
        rows={1}
        placeholder="How can I help u!"
        className=" pl-3 rounded-3xl pt-1 w-[85%] outline-none resize-none overflow-y-auto break-words  scrollbar-hide text-zinc-300" />

      <button onClick={sendAsk} className="rounded-2xl w-20 font-semibold absolute bottom-0 right-0 m-1">Ask</button>
    </div>
  )
}
export default InputBox