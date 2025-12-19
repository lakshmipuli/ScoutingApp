import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  totalMatches = 0;
  totalTeams = 0;
  averageScore = 0;

  constructor() {
    // Initialize with sample data - in a real app, this would come from a service
    this.loadStatistics();
  }

  private loadStatistics() {
    // Placeholder for loading actual statistics from a service
    this.totalMatches = 0;
    this.totalTeams = 0;
    this.averageScore = 0;
  }
}
