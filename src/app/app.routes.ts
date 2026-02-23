import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Services } from './pages/services/services';
import { Team } from './pages/team/team';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'dashboard', component: Dashboard },
  { path: 'services', component: Services },
  { path: 'team', component: Team },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
