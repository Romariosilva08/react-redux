import { combineReducers } from 'redux';
import usuarioSlice from './slices/usuarioSlice';
import objetivosTiposSlice from './slices/objetivosTiposSlice'; 
import transacoesSlice from './slices/transacoesSlices'; 
import contasSlice from './slices/contasSlice';

const rootReducer = combineReducers({
    // Aqui a gente pode combinar vários reducers, mas por enquanto só temos o usuario
    usuario: usuarioSlice,
    objetivos: objetivosTiposSlice, 
    transacoes: transacoesSlice,
    contas: contasSlice,
})

export default rootReducer;