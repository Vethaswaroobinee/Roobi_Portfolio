import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {

  info = [
    { label: 'Name', value: 'Your Name' },
    { label: 'Email', value: 'yourmail@example.com' },
    { label: 'Location', value: 'Melbourne, Australia' },
    { label: 'Availability', value: 'Freelance / Full-time' }
  ];

  highlights = [
    'Frontend Development',
    'Angular Specialist',
    'UI/UX Design Thinking',
    'REST API Integration',
    'Responsive Web Design',
    'Clean Architecture'
  ];

}