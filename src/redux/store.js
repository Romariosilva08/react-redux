import { configureStore } from "@reduxjs/toolkit";
import storage from 'redux-persist/lib/storage'; // Importando o storage do redux-persist
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import rootReducer from './rootReducer'; // Importando o rootReducer

// Importando o persistReducer e o storage do redux-persist
const persistConfig = {
    key: 'root',
    storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedReducer, // Usando o persistedReducer no store
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore redux-persist action types
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
})
   
export const persistor = persistStore(store); // Criando o persistor
export default store;