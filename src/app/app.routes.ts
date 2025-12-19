import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MatchScoutingComponent } from './components/match-scouting/match-scouting';
import { TeamManagementComponent } from './components/team-management/team-management';
import { DataAnalysisComponent } from './components/data-analysis/data-analysis';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'scouting', component: MatchScoutingComponent },
  { path: 'teams', component: TeamManagementComponent },
  { path: 'analysis', component: DataAnalysisComponent },
  { path: '**', redirectTo: '' }
];
