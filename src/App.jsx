import React, { useState } from "react";
import Sidebar from './components/Sidebar';
import ChatWindow from "./components/ChatWindow";
import { getAllChats } from "./redux/allChatsStorage";

const App = () => {

  const chats = getAllChats();
  const [activeChatId, setActiveChatId] = useState(null);
  const [refreshChatsList, setRefreshChatsList] = useState(false)

  return (
    <div className="grid grid-cols-5 h-screen w-full">
      <div className="col-span-1 bg-zinc-700">
        <Sidebar activeChatId={activeChatId} setActiveChatId={setActiveChatId} refreshChatsList={refreshChatsList}/>
      </div>

      <div className="col-span-4">
        <ChatWindow activeChatId={activeChatId} setRefreshChatsList={setRefreshChatsList}/>
      </div>
    </div>
  );
};
export default App;
