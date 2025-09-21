import {all} from 'redux-saga/effects';

import ExampleSaga from './ExampleSaga';



function* RootSaga() {
    console.log('RootSaga started');

yield all([
ExampleSaga()

])
}
export default RootSaga;