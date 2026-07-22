import { Routes} from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Experiences } from './components/experience/experience';
import { Education } from './components/education/education';
import { Certifications } from './components/certifications/certifications';
import { Projects } from './components/projects/projects';
import { Blog } from './components/blog/blog';
import { Dashboard } from './components/dashboard/dashboard';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { WhatIDo } from "./components/what-i-do/what-i-do";

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'experience', component: Experiences },
  { path: 'education', component: Education },
  { path: 'certifications', component: Certifications },
  { path: 'projects', component: Projects },
  { path: 'blog', component: Blog },
  { path: 'dashboard', component: Dashboard },
  { path: 'navbar', component: Navbar },
  { path: 'footer', component: Footer },
  { path: 'what-i-do', component: WhatIDo }

];
