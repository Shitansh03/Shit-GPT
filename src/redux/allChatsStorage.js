export const getAllChats = () => {
  return JSON.parse(localStorage.getItem("allChats")) || [];
};



export const addNewSingleChat = () => {
  const singleChat = getAllChats();

  const singleChatKaContent = {
    id: Date.now(),
    title: "New Chat",
    singleChatMessages: []
  };
  singleChat.push(singleChatKaContent);

  localStorage.setItem("allChats", JSON.stringify(singleChat));

  return singleChatKaContent.id;
};



export const addMessageInSingleChat = (sessionId, userKaQuestion, aiKaAnswer) => {
  const singleChat = getAllChats();

  const updateChats = singleChat.map(currentChat => {
    if (currentChat.id === sessionId) {
      currentChat.singleChatMessages.push({ userKaQuestion, aiKaAnswer });
    }
    return currentChat;
  });
  localStorage.setItem("allChats", JSON.stringify(updateChats));
};



export const updateChatTitle = (activeChatId, newTitle) => {
  const chats = getAllChats();

  const updateChats = chats.map(chat =>
    chat.id === activeChatId ? { ...chat, title: newTitle } : chat
  )
  localStorage.setItem("allChats", JSON.stringify(updateChats))

  console.log("✅ Chat title updated:", { activeChatId, newTitle });

}



export const deleteChat = (chatId)=>{
  const chats = getAllChats();

  const updateChats = chats.filter(e => e.id !== chatId)
  localStorage.setItem("allChats", JSON.stringify(updateChats))
  
}