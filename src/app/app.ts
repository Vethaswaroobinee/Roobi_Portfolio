import { Component, OnInit, OnDestroy } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { Footer } from './components/footer/footer';
import { WhatIDo } from './components/what-i-do/what-i-do';
import { Skills } from './components/skills/skills';
import { Experiences } from './components/experience/experience';
import { Education } from './components/education/education';
import { Certifications } from './components/certifications/certifications';
import { Projects } from './components/projects/projects';
import { Dashboard } from './components/dashboard/dashboard';
import { AnalyticsService } from './services/analytics';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Home,
    Footer,
    WhatIDo,
    Skills,
    Experiences,
    Education,
    Certifications,
    Projects,
    Dashboard
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit, OnDestroy {
  isDark = true;

  private observer!: IntersectionObserver;

  constructor(private analytics: AnalyticsService) {}

  ngOnInit(): void {
    // Count portfolio visit
    this.analytics.trackVisit();
    // Reveal animation
    this.initializeRevealAnimation();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.body.style.backgroundColor = this.isDark
      ? '#0b0f19'
      : '#f8fafc';
    document.body.style.color = this.isDark
      ? '#e2e8f0'
      : '#0f172a';
  }

  private initializeRevealAnimation(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Stop observing once revealed
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    document.querySelectorAll('.reveal').forEach(element => {
      this.observer.observe(element);
    });
  }
}