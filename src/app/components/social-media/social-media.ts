import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../../services/analytics';

@Component({
  selector: 'app-social-media',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './social-media.html',
  styleUrls: ['./social-media.css']
})
export class Social {

  links = [
    { icon: 'fab fa-github', url: 'https://github.com/' },
    { icon: 'fab fa-linkedin', url: 'https://linkedin.com/' },
    { icon: 'fab fa-free-code-camp', url: 'https://instagram.com/' },
    { icon: 'fas fa-phone', url: 'tel:+1234567890' },
    { icon: 'fas fa-envelope', url: 'mailto:yourname@gmail.com' }
  ];

  constructor(private analytics: AnalyticsService) {}

  trackSocial() {
    this.analytics.trackSocialClick();
  }

}