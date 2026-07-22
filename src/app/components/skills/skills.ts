import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills {

  frontend: Skill[] = [
    { name: 'Angular', level: 95, icon: 'fab fa-angular' },
    { name: 'TypeScript', level: 90, icon: 'fas fa-code' },
    { name: 'HTML5', level: 95, icon: 'fab fa-html5' },
    { name: 'CSS3', level: 92, icon: 'fab fa-css3-alt' }
  ];

  backend: Skill[] = [
    { name: 'C#', level: 90, icon: 'fas fa-code' },
    { name: 'ASP.NET Core', level: 88, icon: 'fas fa-server' },
    { name: 'REST APIs', level: 90, icon: 'fas fa-plug' },
    { name: 'SQL Server', level: 88, icon: 'fas fa-database' }
  ];

  tools: Skill[] = [
    { name: 'Azure DevOps', level: 90, icon: 'fas fa-cloud' },
    { name: 'Git', level: 90, icon: 'fab fa-git-alt' },
    { name: 'Azure App Services', level: 85, icon: 'fas fa-globe' },
    { name: 'Visual Studio', level: 95, icon: 'fas fa-laptop-code' },
    { name: 'VS Code', level: 95, icon: 'fas fa-code' },
    { name: 'Postman', level: 90, icon: 'fas fa-paper-plane' },
    { name: 'Burp Suite', level: 80, icon: 'fas fa-shield-alt' },
    { name: 'NVDA & JAWS', level: 85, icon: 'fas fa-universal-access' }
  ];

}