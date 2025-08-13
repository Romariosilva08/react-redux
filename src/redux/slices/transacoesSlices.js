import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from 'uuid'; 

const initialState = {
    transacoes: [],
}

const transacoesSlice = createSlice({
    name: "transacoes",
    initialState,
    reducers: {
        adicionaTransacao: (state, action) => {
            const novaTransacao = action.payload;
            // Adiciona um ID único à transação e a insere no estado com o método push, usando também o desestruturador para pegar os dados da transação
            state.transacoes.push({id: uuidv4(), ...novaTransacao});
        },
    }
})

export const { adicionaTransacao } = transacoesSlice.actions;
export default transacoesSlice.reducer;