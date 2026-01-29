import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { TasksService } from '../../core/services/tasks.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  newTaskTitle = '';
  isLoading = false;
  errorMessage = '';

  selectedTaskId: string | null = null;
  newNoteText = '';

  constructor(
    private tasksService: TasksService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.cdr.detectChanges();
    
    this.tasksService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks = this.sortTasks(tasks);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Failed to load tasks';
        this.isLoading = false;
        this.cdr.detectChanges();
        console.error('Load tasks error:', error);
      }
    });
  }

  sortTasks(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      const aImportantNotCompleted = a.isImportant && !a.isCompleated;
      const bImportantNotCompleted = b.isImportant && !b.isCompleated;
      
      if (aImportantNotCompleted && !bImportantNotCompleted) {
        return -1;
      }
      if (!aImportantNotCompleted && bImportantNotCompleted) {
        return 1;
      }
      
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  createTask(): void {
    if (!this.newTaskTitle.trim()) {
      return;
    }

    this.tasksService.createTask(this.newTaskTitle).subscribe({
      next: (task) => {
        this.tasks = this.sortTasks([...this.tasks, task]);
        this.newTaskTitle = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Failed to create task';
        console.error('Create task error:', error);
      }
    });
  }

  openNoteForm(taskId: string): void {
    this.selectedTaskId = taskId;
    this.newNoteText = '';
  }

  closeNoteForm(): void {
    this.selectedTaskId = null;
    this.newNoteText = '';
  }

  addNote(): void {
    if (!this.selectedTaskId || !this.newNoteText.trim()) {
      return;
    }

    this.tasksService.addNoteToTask(this.selectedTaskId, this.newNoteText).subscribe({
      next: (updatedTask) => {
        const index = this.tasks.findIndex(t => t.id === this.selectedTaskId);
        if (index !== -1) {
          this.tasks[index] = updatedTask;
          this.tasks = this.sortTasks([...this.tasks]);
        }
        this.closeNoteForm();
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Failed to add note';
        console.error('Add note error:', error);
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
