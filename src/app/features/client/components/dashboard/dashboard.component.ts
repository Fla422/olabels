import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientApiService } from '../../services/api.service';

interface StatCard {
  icon: string;
  title: string;
  value: string;
  total?: string;
  progress?: number;
  subtitle?: string;
}

interface Project {
  name: string;
  status: string;
  dueDate: string;
  tasksCompleted: number;
  totalTasks: number;
  budget: string;
  progress: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  stats: StatCard[] = [];
  projects: Project[] = [];
  apiError: string | null = null;
  apiSuccess: string | null = null;
  isLoading: boolean = false;

  constructor(private apiService: ClientApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    this.apiError = null;
    this.apiSuccess = null;

    this.apiService.getDashboard().subscribe({
      next: (response: any) => {
        console.log('Dashboard data loaded from Laravel API', response);
        
        // Map Laravel API response to your component structure
        if (response.stats) {
          this.mapStatsFromApi(response.stats);
        } else {
          this.loadHardcodedStats();
        }

        this.apiSuccess = 'Dashboard loaded successfully!';
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading dashboard from Laravel:', error);
        this.apiError = `Failed to connect to Laravel API: ${error.message || 'Unknown error'}`;
        
        // Load hardcoded data as fallback
        this.loadHardcodedStats();
        this.loadHardcodedProjects();
        this.isLoading = false;
      }
    });
  }

  mapStatsFromApi(apiStats: any): void {
    // Map the API response to your stats format
    this.stats = [
      {
        icon: '✓',
        title: 'Tasks Completed',
        value: apiStats.tasksCompleted?.toString() || '0',
        total: `/ ${apiStats.totalTasks || 0}`,
        progress: apiStats.tasksCompleted ? (apiStats.tasksCompleted / apiStats.totalTasks) * 100 : 0
      },
      {
        icon: '$',
        title: 'Budget Status',
        value: `$${apiStats.budgetSpent || 0}`,
        total: `/ $${apiStats.totalBudget || 0}`,
        progress: apiStats.budgetSpent ? (apiStats.budgetSpent / apiStats.totalBudget) * 100 : 0
      },
      {
        icon: '📁',
        title: 'Active Projects',
        value: apiStats.activeProjects?.toString() || '0',
        subtitle: 'All projects on schedule'
      }
    ];
  }

  loadHardcodedStats(): void {
    this.stats = [
      {
        icon: '✓',
        title: 'Tasks Completed',
        value: '39',
        total: '/ 56',
        progress: 70
      },
      {
        icon: '$',
        title: 'Budget Status',
        value: '$54,500',
        total: '/ $100,000',
        progress: 54
      },
      {
        icon: '📁',
        title: 'Active Projects',
        value: '3',
        subtitle: 'All projects on schedule'
      }
    ];
  }

  loadHardcodedProjects(): void {
    this.projects = [
      {
        name: 'Website Redesign',
        status: 'On Track',
        dueDate: 'Dec 15, 2025',
        tasksCompleted: 12,
        totalTasks: 16,
        budget: '$25,000 of $40,000',
        progress: 75
      }
    ];
  }

  getStatusClass(status: string): string {
    return status === 'On Track' ? 'badge-success' : 'badge-warning';
  }

  getIconColor(icon: string): string {
    if (icon === '✓') return '#bee3f8';
    if (icon === '$') return '#c6f6d5';
    return '#feebc8';
  }
}