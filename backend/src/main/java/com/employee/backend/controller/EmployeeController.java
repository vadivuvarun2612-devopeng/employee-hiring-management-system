package com.employee.backend.controller;


import com.employee.backend.entity.Employee;
import com.employee.backend.repository.EmployeeRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173")

public class EmployeeController {


    private final EmployeeRepository repository;


    public EmployeeController(EmployeeRepository repository){

        this.repository = repository;

    }



    // Get All Employees

    @GetMapping
    public List<Employee> getEmployees(){

        return repository.findAll();

    }



    // Add Employee

    @PostMapping
    public Employee addEmployee(
            @RequestBody Employee employee){

        return repository.save(employee);

    }



    // Get Employee By ID

    @GetMapping("/{id}")
    public Employee getEmployeeById(
            @PathVariable Long id){

        return repository.findById(id)
                .orElseThrow();

    }



    // Update Employee

    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee employee){


        Employee existing =
                repository.findById(id)
                .orElseThrow();



        existing.setFirstName(employee.getFirstName());

        existing.setLastName(employee.getLastName());

        existing.setEmail(employee.getEmail());

        existing.setPhone(employee.getPhone());

        existing.setDepartment(employee.getDepartment());

        existing.setDesignation(employee.getDesignation());

        existing.setSalary(employee.getSalary());

        existing.setStatus(employee.getStatus());



        return repository.save(existing);

    }



    // Delete Employee

    @DeleteMapping("/{id}")
    public String deleteEmployee(
            @PathVariable Long id){


        repository.deleteById(id);


        return "Employee deleted successfully";

    }


}