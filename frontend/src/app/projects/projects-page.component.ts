import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { OperationsApiService } from '../operations-api.service';
import { ProjectProgressWidget } from '../shared/components/project-progress/project-progress-widget.component';
import type { ProjectProgress } from '../shared/models';

@Component({
  imports: [ProjectProgressWidget],
  selector: 'app-projects-page',
  styleUrl: './projects-page.component.scss',
  templateUrl: './projects-page.component.html',
})
export class ProjectsPage implements OnInit {
  private readonly operationsApi = inject(OperationsApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  projects: ProjectProgress[] = [];
  errorMessage = '';
  isLoading = true;

  ngOnInit(): void {
    this.operationsApi.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Projects could not be loaded. Please try again later.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
