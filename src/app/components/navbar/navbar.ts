import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  mobileMenu = false;
  isOpen = false;
  scrolled = false;

  navItems = [
    { title: 'Home', link: '#home' },
    { title: 'About', link: '#about' },
    { title: 'Skills', link: '#skills' },
    { title: 'Experience', link: '#experience' },
    { title: 'Projects', link: '#projects' },
    { title: 'Blog', link: '#blog' },
    { title: 'Contact', link: '#footer' }
  ];

  toggleMenu() {
    this.mobileMenu = !this.mobileMenu;
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.mobileMenu = false;
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 40;
  }

}