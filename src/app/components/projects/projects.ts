import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project';
import { AnalyticsService } from '../../services/analytics';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {

  selectedCategory: string = 'all';

  projects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'Modern animated portfolio with Angular and advanced CSS design.',
      image: 'assets/images/project2.jpg',
      github: '#',
      demo: '#',
      technologies: ['Angular', 'CSS', 'TypeScript'],
      category: 'frontend'
    }
  ];

  filter(category: string) {
    this.selectedCategory = category;
  }

  get filteredProjects() {
    if (this.selectedCategory === 'all') return this.projects;
    return this.projects.filter(p => p.category === this.selectedCategory);
  }

  constructor(private analytics: AnalyticsService) {}

  trackProject(){
    this.analytics.trackProjectClick();
  }

}