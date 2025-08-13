import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    nome: "",
    renda: "",
    objetivoFinanceiro: "",
    orcamentoDiario: 0,
}

const usuarioSlice = createSlice({
    name: "usuario",
    initialState,
    reducers: {
        defineUsuario: (state, action) => {
            // action.payload significa os dados que vem na ação - o que a gente passa quando dispara a ação
            const { nome, renda, objetivoFinanceiro } = action.payload;
            state.nome = nome;
            state.renda = renda;
            state.objetivoFinanceiro = objetivoFinanceiro;
        },

        defineOrcamentoDiario: (state, action) => {
            const renda = action.payload;
            state.renda = parseFloat(renda);
            state.orcamentoDiario = Math.floor(renda / 30); // Calcula o orçamento diário como a renda mensal dividida por 30
        },

        atualizaOrcamento: (state, action) => {
            let valor = Math.abs(action.payload.valor);

            if (action.payload.tipo != "receita") {
                valor = -valor;
            }

            state.orcamentoDiario += parseFloat(valor);
        },

        atualizaSaldoOrcamento: (state, action) => {
            const saldo = action.payload;
            state.orcamentoDiario += parseFloat(saldo);
        }
    }
})

export const { defineUsuario, defineOrcamentoDiario, atualizaOrcamento, atualizaSaldoOrcamento } = usuarioSlice.actions;

export default usuarioSlice.reducer;