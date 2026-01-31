import {useDispatch, useSelector} from 'react-redux'
import { useEffect } from 'react'
import {loadData} from '../middleware/studentActions'

export default function StudentList()
{
   // let list=[]
    const dispatch = useDispatch()
    useEffect(()=>{
        dispatch(loadData())    
    },[])
    let list = useSelector(state=>state.student)
    console.log(list)
    return(<>
        <h1>Student List</h1>
    </>)
}