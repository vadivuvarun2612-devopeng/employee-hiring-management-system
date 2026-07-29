import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getEmployees,
    deleteEmployee
} from "../services/employeeService";

import "../styles/EmployeeList.css";


function EmployeeList() {


    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");

    const navigate = useNavigate();



    useEffect(() => {

        loadEmployees();

    }, []);



    const loadEmployees = async () => {

        try {

            const response = await getEmployees();

            setEmployees(response.data);

        }
        catch(error) {

            console.log(error);

        }

    };



    const handleDelete = async (id) => {


        const confirm =
        window.confirm(
            "Are you sure you want to delete this employee?"
        );


        if(confirm) {

            await deleteEmployee(id);

            loadEmployees();

        }

    };



    const filteredEmployees = employees.filter((employee)=>{


        const fullName =
        employee.firstName +
        " " +
        employee.lastName;


        return (

            fullName
            .toLowerCase()
            .includes(search.toLowerCase())


            ||

            employee.email
            .toLowerCase()
            .includes(search.toLowerCase())


            ||

            employee.department
            ?.toLowerCase()
            .includes(search.toLowerCase())

        );


    });



    return (

        <div className="employee-list-container">


            <h1>
                Employee Directory
            </h1>



            <input

                className="search-box"

                type="text"

                placeholder="Search employee..."

                value={search}

                onChange={(e)=>
                    setSearch(e.target.value)
                }

            />



            <table>


                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Department</th>

                        <th>Designation</th>

                        <th>Salary</th>

                        <th>Status</th>

                        <th>Actions</th>


                    </tr>


                </thead>



                <tbody>


                {
                    filteredEmployees.map((employee)=>(


                        <tr key={employee.id}>


                            <td>
                                {employee.id}
                            </td>


                            <td>
                                {employee.firstName}
                                {" "}
                                {employee.lastName}
                            </td>


                            <td>
                                {employee.email}
                            </td>


                            <td>
                                {employee.phone}
                            </td>


                            <td>
                                {employee.department}
                            </td>


                            <td>
                                {employee.designation}
                            </td>


                            <td>
                                ${employee.salary}
                            </td>


                            <td>

                                <span className="status">

                                    {employee.status}

                                </span>

                            </td>



                            <td>


                                <button

                                className="edit-btn"

                                onClick={()=>

                                    navigate(
                                      `/edit-employee/${employee.id}`
                                    )

                                }

                                >

                                    Edit

                                </button>



                                <button

                                className="delete-btn"

                                onClick={()=>

                                    handleDelete(employee.id)

                                }

                                >

                                    Delete

                                </button>


                            </td>



                        </tr>


                    ))

                }


                </tbody>


            </table>


        </div>

    );

}


export default EmployeeList;