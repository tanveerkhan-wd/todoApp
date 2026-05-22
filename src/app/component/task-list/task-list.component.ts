import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskViewModel } from '../../viewModels/taskViewModel';
import { CommonModule } from '@angular/common';
import { TaskStatusDirective } from '../../directives/task-status.directive';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { ModalComponent } from '../../modals/modal/modal.component';
import { ToastrService } from 'ngx-toastr';
import { FilterComponent } from '../filter/filter.component';
import { FilterViewModel } from '../../viewModels/filterViewModel';
import { TagsFilterComponent } from "../tags-filter/tags-filter.component";

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskStatusDirective, FilterComponent, TagsFilterComponent],
  providers: [BsModalService],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  taskList: TaskViewModel[] = [];
  bsModalRef?: BsModalRef;
  tags: string[] = [];
  filters: FilterViewModel = new FilterViewModel();

  constructor(
    private taskService: TaskService,
    private modalService: BsModalService,
    private alertService: ToastrService
  ) { }

  ngOnInit() {
    this.taskService.GetAllTaskList().subscribe(response => {
      this.taskList = response.data.filter(task => task.taskName.length >= 1);
      this.tags = response.data.map(task => task.tags.split(',')).flat().map(tag => tag.trim()).filter(tag => tag.length >= 1);
    });
  }

  openAddModal() {
    const initialState: ModalOptions = {
      initialState: {
        task: TaskViewModel,
        title: 'Add New Task'
      }
    };
    this.bsModalRef = this.modalService.show(ModalComponent, initialState);
    this.bsModalRef.content.closeBtnName = 'Close';
    this.bsModalRef.content.actionBtnName = 'Save';
    this.bsModalRef.content.saveEvent.subscribe(() => {
      this.alertService.success('Task added successfully');
      this.ngOnInit();
    });
  }

  openEditModal(task: TaskViewModel) {
    const initialState: ModalOptions = {
      initialState: {
        task: task,
        title: 'Update Task'
      }
    };
    this.bsModalRef = this.modalService.show(ModalComponent, initialState);
    this.bsModalRef.content.actionBtnName = 'Update';
    this.bsModalRef.content.closeBtnName = 'Cancel';
    this.bsModalRef.content.saveEvent.subscribe(() => {
      this.alertService.success('Task updated successfully');
      this.ngOnInit();
    });
  }

  applyFilters(filters: FilterViewModel) {
    this.taskService.filterTasks(filters).subscribe(response => {
      this.taskList = response.data;
    });
  }

  filterBytags(tags: string) {
    this.filters.tags = tags;
    this.applyFilters(this.filters);
  }

  deleteTask(taskId: number) {
    this.taskService.deleteTask(taskId).subscribe(() => {
      this.alertService.success('Task deleted successfully');
      this.ngOnInit();
    });
  }
}
