import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Milestone {
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'upcoming';
}

interface Task {
  name: string;
  team: string;
  dateRange: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Upcoming';
}

interface TimelinePhase {
  name: string;
  team: string;
  progress: number;
  startMonth: number;
  duration: number;
  status: 'completed' | 'in-progress' | 'upcoming';
}

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css'
})
export class ProjectDetailsComponent implements OnInit {
  projectName = 'Website Redesign';
  projectDescription = 'Complete redesign of corporate website with modern UI/UX';
  overallProgress = 75;
  startDate = 'Oct 1, 2025';
  endDate = 'Dec 15, 2025';

  activeTab: 'gantt' | 'milestones' | 'tasks' = 'gantt';

  milestones: Milestone[] = [];
  tasks: Task[] = [];
  timelinePhases: TimelinePhase[] = [];
  months = ['Oct', 'Nov', 'Dec', 'Jan'];

  ngOnInit(): void {
    this.loadMilestones();
    this.loadTasks();
    this.loadTimelinePhases();
  }

  loadMilestones(): void {
    this.milestones = [
      {
        title: 'Project Kickoff',
        description: 'Initial project meeting and requirements gathering',
        date: 'Oct 1, 2025',
        status: 'completed'
      },
      {
        title: 'Design Approval',
        description: 'Final design mockups approved by client',
        date: 'Nov 5, 2025',
        status: 'completed'
      },
      {
        title: 'Development Complete',
        description: 'All development work finished and ready for testing',
        date: 'Nov 28, 2025',
        status: 'in-progress'
      },
      {
        title: 'Final Delivery',
        description: 'Project handoff and go-live',
        date: 'Dec 15, 2025',
        status: 'upcoming'
      }
    ];
  }

  loadTasks(): void {
    this.tasks = [
      {
        name: 'Discovery & Research',
        team: 'Design Team',
        dateRange: 'Oct 1 - Oct 15',
        progress: 100,
        status: 'Completed'
      },
      {
        name: 'UI/UX Design',
        team: 'Design Team',
        dateRange: 'Oct 16 - Nov 5',
        progress: 100,
        status: 'Completed'
      },
      {
        name: 'Frontend Development',
        team: 'Dev Team',
        dateRange: 'Nov 6 - Nov 28',
        progress: 60,
        status: 'In Progress'
      },
      {
        name: 'Backend Integration',
        team: 'Dev Team',
        dateRange: 'Nov 20 - Dec 10',
        progress: 30,
        status: 'In Progress'
      },
      {
        name: 'Testing & QA',
        team: 'QA Team',
        dateRange: 'Dec 11 - Dec 15',
        progress: 0,
        status: 'Upcoming'
      }
    ];
  }

  loadTimelinePhases(): void {
    this.timelinePhases = [
      {
        name: 'Discovery & Research',
        team: 'Design Team',
        progress: 100,
        startMonth: 0,
        duration: 0.5,
        status: 'completed'
      },
      {
        name: 'UI/UX Design',
        team: 'Design Team',
        progress: 100,
        startMonth: 0.5,
        duration: 0.7,
        status: 'completed'
      },
      {
        name: 'Frontend Development',
        team: 'Dev Team',
        progress: 60,
        startMonth: 1.2,
        duration: 0.8,
        status: 'in-progress'
      },
      {
        name: 'Backend Integration',
        team: 'Dev Team',
        progress: 30,
        startMonth: 1.7,
        duration: 0.7,
        status: 'in-progress'
      },
      {
        name: 'Testing & QA',
        team: 'QA Team',
        progress: 0,
        startMonth: 2.4,
        duration: 0.2,
        status: 'upcoming'
      }
    ];
  }

  setActiveTab(tab: 'gantt' | 'milestones' | 'tasks'): void {
    this.activeTab = tab;
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'completed': return '✓';
      case 'in-progress': return '⟳';
      case 'upcoming': return '○';
      default: return '○';
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Completed': return 'badge-success';
      case 'In Progress': return 'badge-info';
      case 'Upcoming': return 'badge-warning';
      default: return 'badge-warning';
    }
  }

  getPhaseStyle(phase: TimelinePhase) {
    const left = (phase.startMonth / 4) * 100;
    const width = (phase.duration / 4) * 100;
    return {
      left: left + '%',
      width: width + '%'
    };
  }
}