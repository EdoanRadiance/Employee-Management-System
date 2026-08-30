import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'employee-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-table.component.html',
  styleUrl: './employee-table.component.css'
})
export class EmployeeTableComponent implements OnInit{

  constructor(private employeeService: EmployeeService) { }
  employees: Employee[] = [];
  selectedEmployee: Employee | null = null;

  newEmployee: Employee = {
    id: 0,
    name: '',
    department: '',
    salary: 0,
    email: '',
    position: '',
    isActive: true,
    hireDate: '2002-10-22'
  };

  resetNewEmployee(): void {
    this.newEmployee = {
      id: 0,
      name: '',
      department: '',
      salary: 0,
      email: '',
      position: '',
      isActive: true,
      hireDate: '2002-10-22'
    };
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void{
    this.employeeService.getEmployees().subscribe(employees => {
      this.employees = employees;
    });
  }

  editEmployee(employee: Employee): void{
    this.selectedEmployee = { ...employee };
  }
  
  cancelEdit(): void {
    this.selectedEmployee = null;
  }

  saveEmployee(): void {
    if (this.selectedEmployee) {
      this.employeeService.updateEmployee(this.selectedEmployee.id, this.selectedEmployee).subscribe(() => {
        this.loadEmployees();
        this.selectedEmployee = null;
      });
    }
  }
  
  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  createEmployee(): void {
    this.employeeService.createEmployee(this.newEmployee).subscribe(() => {
      this.loadEmployees();
      this.resetNewEmployee();
    });
  }

  

}


  














