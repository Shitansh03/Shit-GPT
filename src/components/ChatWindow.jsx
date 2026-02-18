import React, { useEffect, useRef, useState } from "react";
import MessageBubble from './MessageBubble'
import InputBox from './InputBox'
import { addMessageInSingleChat, addNewSingleChat, getAllChats, updateChatTitle } from "../redux/allChatsStorage";
import generateTitleUsingAi from '../redux/generateTitleUsingAi';

const ChatWindow = ({ activeChatId, setRefreshChatsList }) => {
  const [showHeading, setShowHeading] = useState(true);

  const [ekChatKaMessage, setEkChatKaMessage] = useState([]);


  useEffect(() => {
    const chats = getAllChats();

    const currentChat = chats.find(e => e.id === activeChatId);
    setEkChatKaMessage(currentChat?.singleChatMessages || [])

    if (!currentChat || currentChat.singleChatMessages.length === 0) {
      setShowHeading(true)
    }
    else {
      setShowHeading(false)
    }

  }, [activeChatId])




  const aiResponse = async(userQuestion, aiAnswer) => {
    setShowHeading(false);

    const updatedMessages = [...ekChatKaMessage, {userKaQuestion: userQuestion, aiKaAnswer: aiAnswer}];
    setEkChatKaMessage(updatedMessages);

    addMessageInSingleChat(activeChatId, userQuestion, aiAnswer);


    if(updatedMessages.length === 1){
      try{
        const newTitle = await generateTitleUsingAi(userQuestion)
        console.log("generated title:", newTitle);
        await updateChatTitle(activeChatId, newTitle);
        setRefreshChatsList(prev=>!prev)
    } 
    catch (err) {
      console.error("Title generation failed:", err);
    }
    }
  };




  return (
    <div className="bg-zinc-800 h-full w-full relative">
      <div>
        {showHeading
          ?
          (
            <p className="text-center p-1 font-semibold text-4xl bg-gradient-to-r from-cyan-400 to-blue-800 text-transparent bg-clip-text">
              Hello user, Ask me Anything
            </p>
          )
          :
          (
            <div className="h-[650px] overflow-y-auto scrollbar-hide">
              <MessageBubble singleMessage={ekChatKaMessage} />
            </div>
          )}
      </div>


      <div className="absolute bottom-0 w-full">
        <InputBox chatWindowKliyeData={aiResponse} />
      </div>
    </div>
  );
};
export default ChatWindow;
