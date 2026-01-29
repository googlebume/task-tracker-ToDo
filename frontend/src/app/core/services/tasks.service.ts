import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private readonly API_URL = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) {}

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.API_URL);
  }

  getTaskById(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.API_URL}/${id}`);
  }

  createTask(title: string): Observable<Task> {
    return this.http.post<Task>(this.API_URL, { title });
  }

  addNoteToTask(taskId: string, text: string): Observable<Task> {
    return this.http.post<Task>(`${this.API_URL}/${taskId}/notes`, { text });
  }
}
