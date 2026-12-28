import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({selector:'app-about',standalone:true, imports:[CommonModule],templateUrl:'./about.component.html',styleUrl:'./about.component.css'})
export class AboutComponent {
dark = false;
 students = [{name:'Moatasem Owayed', id:'YOUR ID', photo:'assets/student.svg'}, {name:'Partner name',id:'PARTNER ID',photo:'assets/student.svg'}];
 toggleTheme(){ this.dark = !this.dark; }
}
