import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import {
  AnalyticsService,
  AnalyticsStats
} from '../../services/analytics';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, OnDestroy {
  stats!: AnalyticsStats;

  private subscription!: Subscription;

  constructor(private analytics: AnalyticsService) {}

  ngOnInit(): void {
    this.subscription = this.analytics.stats$.subscribe(data => {
      this.stats = data;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  resetAnalytics(): void {
    const confirmed = confirm(
      'Are you sure you want to reset all analytics?'
    );

    if (confirmed) {
      this.analytics.resetStats();
    }
  }
}