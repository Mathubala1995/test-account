import { takeEvery, call, put } from "redux-saga/effects";
import { apiCall2} from "../Action/ExampleAction"


// function* handleApiCall() {

//    console.log('handleApiCall started');

//    try {
//       const response = yield call(apiCall);
//       console.log("response", response)
//       if (response?.status === 200 || response?.data?.statusCode === 200) {
//          yield put({ type: 'EXAMPLE_REDUCER', payload: { responseData: response.data } })

//       }


//    }

//    catch (error) {
//       if (error.code === 'ERR_NETWORK') {
//          yield put({ type: 'NETWORK_ERROR', payload: 'Network error occurred' });
//       } else {
//          yield put({ type: 'NETWORK_ERROR', payload: error.message || 'Something went wrong' });
//       }
//    }
// }


function* handleApiCall2() {

   try {
      const response = yield call(apiCall2);
      console.log("response", response)


      if (response?.status === 200 || response?.data?.statusCode === 200) {
         yield put({ type: 'EXAMPLE_REDUCER', payload: { responseData: response.data } })

      }
   }

   catch (error) {
      if (error.code === 'ERR_NETWORK') {
         yield put({ type: 'NETWORK_ERROR', payload: 'Network error occurred' });
      } else {
         yield put({ type: 'NETWORK_ERROR', payload: error.message || 'Something went wrong' });
      }
   }
}



function* ExampleSaga() {
   // yield takeEvery('EXAMPLESAGA', handleApiCall)

   yield takeEvery('EXAMPLESAGA',handleApiCall2 )


}
export default ExampleSaga;