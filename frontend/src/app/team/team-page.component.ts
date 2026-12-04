import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { OperationsApiService } from '../operations-api.service';
import type { TeamMember } from '../shared/models';

@Component({
  selector: 'app-team-page',
  styleUrl: './team-page.component.scss',
  templateUrl: './team-page.component.html',
})
export class TeamPage implements OnInit {
  private readonly operationsApi = inject(OperationsApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  members: TeamMember[] = [];
  errorMessage = '';
  isLoading = true;

  get assignedTasks(): number {
    return this.members.reduce((assigned, member) => assigned + member.assignedTasks, 0);
  }

  get completedTasks(): number {
    return this.members.reduce((completed, member) => completed + member.completedTasks, 0);
  }

  ngOnInit(): void {
    this.operationsApi.getTeam().subscribe({
      next: (members) => {
        this.members = members;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Team members could not be loaded. Please try again later.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
