import { useEffect, useState } from "react";
import { 
    getEmployeeById,
    updateEmployee
} from "../services/employeeService";

import { useNavigate, useParams } from "react-router-dom";

import "../styles/AddEmployee.css";


function EditEmployee() {


    const { id } = useParams();

    const navigate = useNavigate();


    const [employee, setEmployee] = useState({

        firstName:"",
        lastName:"",
        email:"",
        phone:"",
        department:"",
        designation:"",
        salary:"",
        status:"Active"

    });



    useEffect(()=>{

        loadEmployee();

    },[]);



    const loadEmployee = async()=>{

        try{

            const response =
            await getEmployeeById(id);

            setEmployee(response.data);

        }
        catch(error){

            console.log(error);

        }

    };



    const handleChange = (e)=>{

        setEmployee({

            ...employee,

            [e.target.name]:e.target.value

        });

    };



    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{

            await updateEmployee(id,employee);


            alert(
                "Employee updated successfully!"
            );


            navigate("/employees");


        }
        catch(error){

            console.log(error);

            alert(
                "Update failed"
            );

        }

    };



    return(

        <div className="employee-form-container">


            <h1>
                Edit Employee
            </h1>



            <form onSubmit={handleSubmit}>


                <div className="form-grid">


                    <input
                    name="firstName"
                    value={employee.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    />


                    <input
                    name="lastName"
                    value={employee.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    />


                    <input
                    name="email"
                    value={employee.email}
                    onChange={handleChange}
                    placeholder="Email"
                    />


                    <input
                    name="phone"
                    value={employee.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    />


                    <input
                    name="department"
                    value={employee.department}
                    onChange={handleChange}
                    placeholder="Department"
                    />


                    <input
                    name="designation"
                    value={employee.designation}
                    onChange={handleChange}
                    placeholder="Designation"
                    />


                    <input
                    name="salary"
                    value={employee.salary}
                    onChange={handleChange}
                    placeholder="Salary"
                    />


                    <select
                    name="status"
                    value={employee.status}
                    onChange={handleChange}
                    >

                        <option>
                            Active
                        </option>

                        <option>
                            Inactive
                        </option>

                    </select>


                </div>



                <button type="submit">

                    Update Employee

                </button>


            </form>


        </div>

    );

}


export default EditEmployee;