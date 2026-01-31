import axios from 'axios'

const actionTypes ={
    LoadStudentList:'LoadStudentList',
    NewStudent:'NewStudent',
    EditStudent:'EditStudent',
    DeleteStudent:'DeleteStudent',
    ViewStudent:'ViewStudent',
    Err:'Err'
}

export const loadData = ()=>{
    return (dispatch)=>{

        axios.get('http://localhost:4564/api/students')
        .then((response)=>{
            dispatch({
                type:actionTypes.LoadStudentList,
                payload:response.data
            });
        })
        .catch((err)=>{
            dispatch({
                type:actionTypes.Err,
                payload:err
            })
        })
    }
}

export const newStudent = (rec)=>{
    return (dispatch)=>{
        axios.post('http://localhost:4564/api/students',rec)
        .then((data)=>{
            dispatch({
                type:actionTypes.NewStudent,
                payload:data.data
            });
        })
        .catch((err)=>{
            dispatch({
                type:actionTypes.Err,
                payload:err
            })
        })
    }
}
