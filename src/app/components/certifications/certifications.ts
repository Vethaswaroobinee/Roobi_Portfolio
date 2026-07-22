import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Certification } from '../../models/certification';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrls: ['./certifications.css']
})
export class Certifications {

  certifications: Certification[] = [
    {
      title: 'How Google Does Machine Learning',
      organization: 'Google Cloud - Coursera',
      date: 'July 2020',
      description: 'Completed Google Cloud’s Machine Learning course on Coursera, learning how Google develops, trains, and deploys machine learning models using cloud technologies.',
      image: 'assets/certificates/How_google_does_ML.jpg',
      showActions: true
    },
    {
      title: 'Launching into Machine Learning',
      organization: 'Google Cloud - Coursera',
      date: 'August 2020',
      description: 'Learned the fundamentals of machine learning and how to apply them in real-world scenarios.',
      image: 'assets/certificates/launching_into_ML.jpg',
      showActions: true
    },
    {
      title: 'Introduction to TensorFlow',
      organization: 'Google Cloud - Coursera',
      date: 'September 2020',
      description: 'Learned the fundamentals of TensorFlow and how to build and train machine learning models.',
      image: 'assets/certificates/Introduction_to_tensorflow.jpg',
      showActions: true
    },
    {
      title: 'Microsoft Azure Containers Infrastructure',
      organization: 'Accenture',
      date: 'May 2023',
      description: 'Completed training on Azure container infrastructure, deployment, and cloud services.',
      showActions: false
    },
    {
      title: 'Responsive Web Design Developer Certification',
      organization: 'FreeCodeCamp',
      date: 'June 2026',
      description: 'Earned certification in responsive web design using HTML5, CSS3, Flexbox, Grid, accessibility, and modern web development best practices.',
      image: 'assets/certificates/Responsive_Web_Design.png',
      showActions: true
    },
    {
      title: 'Legacy Responsive Web Design Developer V8 Certification',
      organization: 'FreeCodeCamp',
      date: 'June 2026',
      description: 'Completed the Legacy Responsive Web Design Developer Certification, gaining skills in responsive layouts, accessibility, and building mobile-friendly web applications.',
      image : 'assets/certificates/Legacy_Responsive_Web Design_V8.png',
      showActions: true
    }
  ];

  viewCertificate(image: string): void {
  window.open(image, '_blank');
}

}