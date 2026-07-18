import { configureStore } from '@reduxjs/toolkit'
import PasteSlice from './Fetures/Pasteslice'

export const store = configureStore({
  reducer: {
    Paste : PasteSlice,
  },
})