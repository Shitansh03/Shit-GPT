import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  multipleChats: [],
  activeChatId: null,
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {

    addChat: (state, action) => {
      const {id, title} = action.payload
      state.multipleChats.push({id, title, singleChat: []})
      state.activeChatId = id
    },


    setActiveChat: (state, action) => {
      state.activeChatId = action.payload
    },


    addMessage: (state, action) => {
      const {chatId, message} = action.payload
      const newMessage = state.multipleChats.find(e=>e.id === chatId)
      if(newMessage){
        newMessage.singleChat.push(message)
      }
    },


    clearChat: (state, action) => {
      const deleteChatId = action.payload
      state.multipleChats = state.multipleChats.filter(e=>e.id !== deleteChatId)

      if(state.activeChatId === deleteChatId){
        state.activeChatId = null
      }
      }
    }
})

export const { addChat, setActiveChat, addMessage, clearChat } = chatSlice.actions
export default chatSlice.reducer
