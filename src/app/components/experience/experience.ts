import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../models/experience';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class Experiences {

  experiences: Experience[] = [
    {
      company: 'Accenture',
      role: 'Custom Software Engineering Analyst',
      duration: 'Aug 2021 - Apr 2025',
      description: 'Developed enterprise web applications using Angular, TypeScript, C#, and ASP.NET Core. Built reusable components, integrated REST APIs, optimized SQL queries, implemented CI/CD pipelines with Azure DevOps, managed Azure App Services, and delivered secure, accessible solutions in Agile teams.'
    },
    {
      company: 'Cognizant',
      role: 'Program Analyst Trainee',
      duration: 'Feb 2021 - Jul 2021',
      description: 'Worked with Big Data technologies including MongoDB, Cassandra, and NoSQL databases. Explored distributed database concepts and compared schema design with traditional relational databases.'
    },
    {
      company: 'Shiash Info Solutions Private Limited',
      role: 'Software Development Intern',
      duration: 'Aug 2020 - Jan 2021',
      description: 'Assisted in developing and debugging C# and ASP.NET Core applications, worked with SQL Server, implemented authentication features, and gained hands-on experience with Visual Studio and backend integration.'
    }
  ];

}