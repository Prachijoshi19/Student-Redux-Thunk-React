import {createStore,applyMiddleware} from 'redux'
import {thunk} from 'redux-thunk'

const studentReducer = (state={student:[]},action)=>{
 
    if(action.type === 'LoadStudentList')
    {
        return{
            ...state,
            student:action.payload
        }
    }
    else if(action.type === 'NewStudent')
    {
        return{
            ...state,
            student:[...state.student,action.payload]
        }
    }
    else if(action.type === 'Err')
    {
        return action.payload
    }
    return state;
}

const store = createStore(studentReducer,applyMiddleware(thunk))

export default store;