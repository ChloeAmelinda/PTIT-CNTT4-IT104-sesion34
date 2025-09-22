// src/store/store.ts
import { createStore } from 'redux';
import studentReducer from './reducer/reducer';

export const store = createStore(studentReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
