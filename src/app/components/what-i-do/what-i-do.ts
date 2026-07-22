import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-what-i-do',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './what-i-do.html',
  styleUrls: ['./what-i-do.css']
})
export class WhatIDo {

  services = [
    {
      icon: 'fas fa-laptop-code',
      title: 'Angular Development',
      desc: 'Developing scalable, responsive, and maintainable web applications using Angular, TypeScript, HTML5, and CSS3.'
    },
    {
      icon: 'fas fa-code-branch',
      title: '.NET & API Integration',
      desc: 'Building and integrating RESTful APIs using C#, ASP.NET Core, and SQL Server to deliver secure and reliable applications.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Azure & DevOps',
      desc: 'Implementing CI/CD pipelines with Azure DevOps, managing Azure App Services, Git repositories, and automated deployments.'
    },
    {
      icon: 'fas fa-database',
      title: 'Database Management',
      desc: 'Writing optimized SQL queries, stored procedures, and supporting database migrations and performance tuning.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Security & Accessibility',
      desc: 'Developing secure and accessible applications using Burp Suite, OWASP practices, NVDA, and JAWS accessibility testing.'
    },
    {
      icon: 'fas fa-users-cog',
      title: 'Agile Collaboration',
      desc: 'Collaborating with cross-functional teams in Agile environments to deliver high-quality software through continuous improvement.'
    }
  ];

}