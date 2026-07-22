import { Component, AfterViewInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit, OnDestroy {

  roles = [
    'Angular Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'UI/UX Enthusiast'
  ];

  displayedRole = '';
  currentRole = 0;
  currentChar = 0;
  isDeleting = false;

  private timer?: ReturnType<typeof setTimeout>;

  constructor(private cdr: ChangeDetectorRef) {}

  ngAfterViewInit(): void {
    this.timer = setTimeout(() => {
      this.typeEffect();
    }, 300);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  typeEffect(): void {

    const word = this.roles[this.currentRole];

    if (!this.isDeleting) {

      this.currentChar++;
      this.displayedRole = word.substring(0, this.currentChar);

      this.cdr.detectChanges();

      if (this.currentChar === word.length) {
        this.isDeleting = true;

        this.timer = setTimeout(() => {
          this.typeEffect();
        }, 1500);

        return;
      }

    } else {

      this.currentChar--;
      this.displayedRole = word.substring(0, this.currentChar);

      this.cdr.detectChanges();

      if (this.currentChar === 0) {
        this.isDeleting = false;
        this.currentRole =
          (this.currentRole + 1) % this.roles.length;
      }
    }

    this.timer = setTimeout(
      () => this.typeEffect(),
      this.isDeleting ? 60 : 120
    );
  }
}