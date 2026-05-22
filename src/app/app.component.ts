import { Component } from '@angular/core';
import { TaskListComponent } from './component/task-list/task-list.component';
import { CommonModule } from '@angular/common';
import { SharedModule } from './shared/shared.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskListComponent, CommonModule, SharedModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TODO App';
}
