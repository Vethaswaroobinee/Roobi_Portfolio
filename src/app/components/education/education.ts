import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Educations } from '../../models/education';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrls: ['./education.css']
})
export class Education {

  educationList: Educations[] = [
  {
    institution: 'Panimalar Engineering College',
    degree: 'Bachelor of Engineering (Electronics and Communication Engineering)',
    duration: '2017 - 2021',
    cgpa: '9.08'
  }
];
}