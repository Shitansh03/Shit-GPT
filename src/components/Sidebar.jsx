import { useEffect, useState } from "react";
import { addNewSingleChat, deleteChat, getAllChats } from "../redux/allChatsStorage";
import deleteIcon from '../assets/deleteIcon.png';
import addIcon from '../assets/addIcon.png'
import chatgptIcon from '../assets/chatgptIcon.png'


const Sidebar = ({ activeChatId, setActiveChatId, refreshChatsList }) => {

  const [allChats, setAllChats] = useState([]);


  useEffect(()=>{
    const chat = getAllChats();
    setAllChats(chat)
  },[refreshChatsList])


  useEffect(() => {
    const loadChats = () => setAllChats(getAllChats());
    loadChats();

    window.addEventListener("storage", loadChats);
    return () => window.removeEventListener("storage", loadChats);
  }, []);



  const handleNewChat = () => {
    addNewSingleChat("new chat")

    const updatedChats = getAllChats();
    setAllChats(updatedChats);
    setActiveChatId(updatedChats[updatedChats.length - 1].id);
  }


  const handleDeleteChat = (e,chatId)=>{
    e.stopPropagation();
    
    if(chatId === activeChatId){
      deleteChat(chatId)
      const newChatId = addNewSingleChat();
      setActiveChatId(newChatId);
    }
    else{
      deleteChat(chatId)
    }

    setAllChats(getAllChats());
  }

  return (
    <div>
      <div className='flex gap-5 m-2 justify-center items-center'>
        <img src={chatgptIcon} alt="chatgpt Icon" className="w-10 h-10"/>
        <p className='font-semibold text-4xl text-zinc-400'>Shit-GPT</p>
      </div>

      <div onClick={handleNewChat} className='mt-7 cursor-pointer flex items-center gap-5 pl-4'>
        <img src={addIcon} alt='add'/>
        <p className='text-2xl text-zinc-100'>
          New Chat
        </p>
      </div>

      <div className='m-4' >
        <p className="font-bold text-center mb-1 text-zinc-200">Recent Chats</p>
        <ul className="h-[500px] overflow-y-auto bg-amber-200 scrollbar-hide">
          {
            allChats.slice().reverse().map((item => (
              <li
                key={item.id}
                onClick={() => setActiveChatId(item.id)}
                className=" truncate p-2 rounded-2xl bg-zinc-600 mt-4 hover:font-bold hover:p-3 flex items-center justify-between">
                <p>{item.title}</p>
                <img 
                src={deleteIcon}
                alt="delete"
                onClick={(e)=>handleDeleteChat(e,item.id)}/>
              </li>
            )))
          }
        </ul>
      </div>
    </div>
  );
};
export default Sidebar;
