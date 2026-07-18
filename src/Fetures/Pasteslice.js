import { createSlice } from '@reduxjs/toolkit'
import toast from "react-hot-toast";
// safely load pastes from local storage 
const loadPaste = () => {
  try {
    const data = localStorage.getItem("pastes")
    return data ? JSON.parse(data) : [] 
  } catch (error) {
     console.error("Error parsing localStorage:", error);
     localStorage.removeItem("pastes");
    return [];
    
  }
}

const initialState = {
pastes: loadPaste()
}

export const PasteSlice = createSlice({
  name: 'Paste',
  initialState,
  reducers: {

    addPaste : (state , action) => {
      const paste = action.payload
      state.pastes.push(paste)
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast('✅Paste Created Successfully.');
    },
    
    updatePaste: (state, action) => {
      
      const updatedPaste = action.payload;
        console.log(action.payload);

      const index = state.pastes.findIndex(
        (paste) => String(paste.id) === String(updatedPaste.id)
      );

      if (index !== -1) {
        state.pastes[index] = updatedPaste;

        localStorage.setItem(
          "pastes",
          JSON.stringify(state.pastes)
        );

        toast.success("Paste updated successfully!");
      }
    },

    removeAllPaste: (state, action) => {
      state.pastes =[]

      localStorage.removeItem("pastes")
      toast.success("All Items are Removed  successfully!");
    },

    removeFromPaste: (state, action) => {
       const removePaste = action.payload;
       const index = state.pastes.findIndex(
        (item) => item.id === removePaste);

        if (index >= 0 ){
          state.pastes.splice(index , 1 )
        }
       
        localStorage.setItem ("pastes" , JSON.stringify(state.pastes))

        toast("Paste Deleted ")

   
    },
  },
})

// Action creators are generated for each case reducer function
export const { addPaste, updatePaste, removeAllPaste, removeFromPaste } = PasteSlice.actions

export default PasteSlice.reducer