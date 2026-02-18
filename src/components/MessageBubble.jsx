import { useRef, useEffect} from "react";
import MarkdownRenderer from "../redux/markDownRenderer"


const MessageBubble = ({ singleMessage }) => {

  const messagesEndRef = useRef(null);

   useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [singleMessage]);


  return (
    <div className="p-2">
      <div className="overflow-y-auto scrollbar-hide">
        <ul className="flex flex-col gap-28">
          {
            singleMessage.map((item, index) => (
              <li key={index} className="flex flex-col gap-8">
                <p className="max-w-1/3 bg-green-300 py-1 px-4 self-end rounded-b-3xl rounded-tl-3xl">
                  <MarkdownRenderer content={item.userKaQuestion} />
                </p>

                <p className="max-w-2/3 bg-green-300 rounded-b-3xl rounded-tr-3xl self-start px-2 py-1">
                  <MarkdownRenderer content={item.aiKaAnswer} />
                </p>

                <div ref={messagesEndRef} />
              </li>
            ))
          }
        </ul>

      </div>
    </div>
  )
}
export default MessageBubble





//<ReactMarkDown
// rehypePlugins={[rehypeHighlight]}>
// remarkPlugins={[remarkGfm]}
// </ReactMarkDown>
// {item.aiKaAnswer}

// to ye sb import krne k baad and apne text ko iske andr wrap up krne k baad ye directly hi chatgpt jaise hi response deta hai like ki heading vagera ko bold krna and code wale block ko ek box me pack krke color full banake dena

// but if we want ki more feature ho to apn isko apne hisab se customize kr skte hai

