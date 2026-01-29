import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TasksService } from '../../core/services/tasks.service';
import { AuthService } from '../../core/services/auth.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-ionic-tasks',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './ionic-tasks.component.html',
  styleUrls: ['./ionic-tasks.component.scss']
})
export class IonicTasksComponent implements OnInit {
  tasks: Task[] = [];
  isLoading = false;

  constructor(
    private tasksService: TasksService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.tasksService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tasks', error);
        this.isLoading = false;
      }
    });
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/ionic/login']);
  }

  refreshTasks(event: any) {
    this.tasksService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        event.target.complete();
      },
      error: (error) => {
        console.error('Error refreshing tasks', error);
        event.target.complete();
      }
    });
  }
}
