import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OperationsApiService } from '../operations-api.service';
import type { TaskItem } from '../shared/models';

@Component({
  imports: [FormsModule],
  selector: 'app-my-tasks-page',
  styleUrl: './my-tasks-page.component.scss',
  templateUrl: './my-tasks-page.component.html',
})
export class MyTasksPage implements OnInit {
  private readonly operationsApi = inject(OperationsApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  tasks: TaskItem[] = [];
  errorMessage = '';
  isLoading = true;
  status = 'All';

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.operationsApi.getMyTasks(this.status === 'All' ? undefined : this.status).subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Your tasks could not be loaded. Please try again later.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  onStatusChange(status: string): void {
    this.status = status;
    this.loadTasks();
  }
}
