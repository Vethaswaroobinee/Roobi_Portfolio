import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AnalyticsStats {
  visits: number;
  projectClicks: number;
  socialClicks: number;
  resumeDownloads: number;
  emailClicks: number;
  phoneClicks: number;
  githubClicks: number;
  linkedinClicks: number;
  lastVisit: string;
}

@Injectable({
  providedIn: 'root'
})

export class AnalyticsService {
  private readonly storageKey = 'portfolio-analytics';

  private data: AnalyticsStats = {
    visits: 0,
    projectClicks: 0,
    socialClicks: 0,
    resumeDownloads: 0,
    emailClicks: 0,
    phoneClicks: 0,
    githubClicks: 0,
    linkedinClicks: 0,
    lastVisit: ''
  };

  private statsSubject = new BehaviorSubject<AnalyticsStats>(this.data);

  readonly stats$ = this.statsSubject.asObservable();

  constructor() {
    this.load();
  }

  // -----------------------------
  // Local Storage
  // -----------------------------

  private load(): void {
    const saved = localStorage.getItem(this.storageKey);
    if (!saved) {
      return;
    }
    try {
      this.data = JSON.parse(saved);
      this.statsSubject.next({ ...this.data });
    } catch (error) {
      console.error('Invalid analytics data.', error);
      localStorage.removeItem(this.storageKey);
    }
  }

  private save(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.data)
    );
    this.statsSubject.next({ ...this.data });
  }

  // -----------------------------
  // Visit Tracking
  // -----------------------------

  trackVisit(): void {
    this.data.visits++;
    this.data.lastVisit = new Date().toISOString();
    this.save();
  }

  // -----------------------------
  // Click Tracking
  // -----------------------------

  trackProjectClick(): void {
    this.data.projectClicks++;
    this.save();
  }

  trackSocialClick(): void {
    this.data.socialClicks++;
    this.save();
  }

  trackResumeDownload(): void {
    this.data.resumeDownloads++;
    this.save();
  }

  trackEmailClick(): void {
    this.data.emailClicks++;
    this.save();
  }

  trackPhoneClick(): void {
    this.data.phoneClicks++;
    this.save();
  }

  trackGithubClick(): void {
    this.data.githubClicks++;
    this.save();
  }

  trackLinkedinClick(): void {
    this.data.linkedinClicks++;
    this.save();
  }

  // -----------------------------
  // Public API
  // -----------------------------

  getStats(): AnalyticsStats {
    return { ...this.data };
  }

  resetStats(): void {
    this.data = {
      visits: 0,
      projectClicks: 0,
      socialClicks: 0,
      resumeDownloads: 0,
      emailClicks: 0,
      phoneClicks: 0,
      githubClicks: 0,
      linkedinClicks: 0,
      lastVisit: ''
    };
    this.save();
  }
}