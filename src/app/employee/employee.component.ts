import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { EmpfilterPipe } from '../shared/pipes/empfilter.pipe';
import  Swal  from 'sweetalert2';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    EmpfilterPipe
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent {
  showfilters=false;


  employeeList = [
    {id:1,name:"Erős László",age:35,email:"ex1@ex.hu",salary:200000,city:"Szeged"},
    {id:2,name:"Erős Lajos",age:35,email:"ex2@ex.hu",salary:200100,city:"Szigetszentmiklós"},
    {id:3,name:"Erős Levente",age:35,email:"ex3@ex.hu",salary:200200,city:"Szolnok"},
    {id:4,name:"Erős Léna",age:32,email:"ex4@ex.hu",salary:200300,city:"Szigetvár"},
    {id:5,name:"Erős Lukrécia",age:32,email:"ex5@ex.hu",salary:200400,city:"Szentes"},
    {id:6,name:"Erős Leia",age:32,email:"ex6@ex.hu",salary:200500,city:"Szilvásvárad"},
    {id:7,name:"Erős Lilla",age:32,email:"ex7@ex.hu",salary:200600,city:"Szekszárd"},
    {id:8,name:"Erős Lázár",age:35,email:"ex8@ex.hu",salary:200700,city:"Szabolcs"},
    {id:9,name:"Erős Lukács",age:35,email:"ex9@ex.hu",salary:200800,city:"Szajka"},
    {id:10,name:"Erős Liza",age:32,email:"ex10@ex.hu",salary:200900,city:"Sződ"},
  ];

  filteredCity=new FormControl('');
  filteredName= new FormControl('');

  filteredEmpList=this.employeeList;

  toggleFilter(){
    console.log("kattintva");
    this.showfilters=!this.showfilters;
  }

  showAlert(){
    //alert("műkszik")
    // vagy
    Swal.fire({
      title:"Működik",
      showConfirmButton:false,
      icon:"info",
      timer:3000
    })
  }

}
