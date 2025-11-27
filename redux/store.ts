import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";


import articleReducer from  "./Slices/articleSlice";
import adminReducer from './Slices/adminSlice';
import contactReducer from  "./Slices/contactSlice";
export const store = configureStore({
  reducer: {
 
    articles: articleReducer,
    admin: adminReducer,
    contact: contactReducer
  },
 
}
);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
