import {applyMiddleware,createStore} from 'redux';
import RootReducer from './Redux/Reducer/RootReducer';
import RootSaga from './Redux/Saga/RootSaga';
import createSagaMiddleware from 'redux-saga';

console.log('Store created, starting RootSaga');
const sagaMiddleware = createSagaMiddleware();

const Store = createStore(RootReducer, applyMiddleware(sagaMiddleware))


sagaMiddleware.run(RootSaga)



export default Store;