import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskInterface } from '../interface/task';
import { TaskViewModel } from '../viewModels/taskViewModel';
import { FilterViewModel } from '../viewModels/filterViewModel';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  apiUrl: string = 'https://freeapi.miniprojectideas.com/api/JWT/';

  constructor(private http: HttpClient) { }

  GetAllTaskList(): Observable<TaskInterface> {
    return this.http.get<TaskInterface>(`${this.apiUrl}GetAllTaskList`);
  }

  createTask(task:TaskViewModel): Observable<TaskInterface> {
    console.log(task);
    return this.http.post<TaskInterface>(`${this.apiUrl}CreateNewTask`, task);
  }

  updateTask(task: TaskViewModel): Observable<TaskInterface> {
    return this.http.put<TaskInterface>(`${this.apiUrl}UpdateTask`, task);
  }

  filterTasks(filter: FilterViewModel): Observable<TaskInterface> {
    return this.http.post<TaskInterface>(`${this.apiUrl}FilterTaskList`, filter);
  }

  deleteTask(taskId: number): Observable<TaskInterface> {
    return this.http.delete<TaskInterface>(`${this.apiUrl}DeleteTask?itemId=${taskId}`);
  }
}
