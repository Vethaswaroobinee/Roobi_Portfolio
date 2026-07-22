import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Blogs } from '../../models/blog';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class Blog {

  blogs: Blogs[] = [
    {
      title: 'Mastering Angular Standalone Components',
      excerpt: 'Learn how standalone components simplify Angular architecture and improve scalability.',
      date: 'June 2026',
      readTime: '5 min read',
      image: 'assets/images/blog1.jpg'
    },
    {
      title: 'Building Beautiful UI with CSS Glassmorphism',
      excerpt: 'A deep dive into modern glass UI effects used in today’s web applications.',
      date: 'May 2026',
      readTime: '4 min read',
      image: 'assets/images/blog2.jpg'
    },
    {
      title: 'Optimizing Angular Performance',
      excerpt: 'Practical techniques to make Angular apps faster and more efficient.',
      date: 'April 2026',
      readTime: '6 min read',
      image: 'assets/images/blog3.jpg'
    }
  ];

}