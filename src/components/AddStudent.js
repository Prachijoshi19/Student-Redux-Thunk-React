import {newStudent} from '../middleware/studentActions'
import { useDispatch } from 'react-redux';

export default function AddStudent()
{
     const dispatch = useDispatch()
    function handleAddNew(e)
    {
        e.preventDefault();
        //create temp object using form data
        let temp ={
            
        }
        dispatch(newStudent(temp))
    }
    return(<>
        <form onSubmit={handleAddNew}>
            Rollno:<input type="text" name="rollno" placeholder="Enter rollno" /><br></br>
            First Name:<input type="text" name="firstName" placeholder="Enter first Name" /><br></br>
            Last Name:<input type="text" name="lastName" placeholder="Enter Last Name" /><br></br>
            Address:<input type="text" name="address" placeholder="Enter Address" /><br></br>
            Email Id:<input type="text" name="email" placeholder="Enter email id" /><br></br>
            Contact No:<input type="text" name="contactNo" placeholder="Enter contact no" /><br></br>
            Course:<input type="text" name="course" placeholder="Enter course" /><br></br>
            Education:<input type="text" name="education" placeholder="Enter education" /><br></br>
            <input type="submit" value="ADD NEW STUDENT" />
        </form>   
    </>)
}