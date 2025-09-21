

export const initialState = {


    dataList: [],




}

const ExampleReducer = (state = initialState, action) => {

    switch (action.type) {

       case 'EXAMPLE_REDUCER':
        return{...state, dataList: action.payload.responseData}
           

            default:
                return state;
    }
   
}
export default ExampleReducer;