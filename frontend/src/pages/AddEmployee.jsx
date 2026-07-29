import { useState } from "react";
import { addEmployee } from "../services/employeeService";
import "../styles/AddEmployee.css";


function AddEmployee() {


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



    const handleChange = (e) => {

        setEmployee({

            ...employee,
            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            await addEmployee(employee);

            alert("Employee registered successfully!");

            setEmployee({

                firstName:"",
                lastName:"",
                email:"",
                phone:"",
                department:"",
                designation:"",
                salary:"",
                status:"Active"

            });


        }
        catch(error){

            console.log(error);

            alert("Employee registration failed");

        }

    };



    return (

        <div className="employee-form-container">


            <h1>
                Register New Employee
            </h1>


            <form onSubmit={handleSubmit}>


                <div className="form-grid">


                    <input
                    name="firstName"
                    placeholder="First Name"
                    value={employee.firstName}
                    onChange={handleChange}
                    required
                    />


                    <input
                    name="lastName"
                    placeholder="Last Name"
                    value={employee.lastName}
                    onChange={handleChange}
                    required
                    />


                    <input
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={employee.email}
                    onChange={handleChange}
                    required
                    />


                    <input
                    name="phone"
                    placeholder="Phone Number"
                    value={employee.phone}
                    onChange={handleChange}
                    required
                    />


                    <input
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
                    />


                    <input
                    name="designation"
                    placeholder="Designation"
                    value={employee.designation}
                    onChange={handleChange}
                    />


                    <input
                    name="salary"
                    placeholder="Salary"
                    type="number"
                    value={employee.salary}
                    onChange={handleChange}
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

                    Register Employee

                </button>


            </form>


        </div>

    );

}


export default AddEmployee;