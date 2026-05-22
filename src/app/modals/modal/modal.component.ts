import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { TaskViewModel } from '../../viewModels/taskViewModel';
import { CommonModule, DatePipe } from '@angular/common';
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TaskInterface } from '../../interface/task';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
  providers: [DatePipe]
})
export class ModalComponent implements OnInit{
  title: string = '';
  closeBtnName: string = 'Close';
  actionBtnName: string = 'Save';
  task: TaskViewModel = new TaskViewModel();
  taskForm!: FormGroup;
  isUpdating: boolean = false;

  @Output() saveEvent: EventEmitter<TaskInterface> = new EventEmitter<TaskInterface>();

  constructor(
    public bsModalRef: BsModalRef,
    private fb: FormBuilder,
    private taskService: TaskService,
    private datePipe: DatePipe
  ) {}

  ngOnInit() {
    this.initForm();

    if (this.task && this.task.itemId) {
      this.isUpdating = true;
      const formattedDueDate = this.task.dueDate ? this.datePipe.transform(this.task.dueDate, 'yyyy-MM-dd'): null;

      this.taskForm.patchValue({
        ...this.task,
        dueDate: formattedDueDate,
      });
    }
  }

  initForm() {
    this.taskForm = this.fb.group({
      taskName: ['', [Validators.required, Validators.minLength(3)]],
      tags: ['', [Validators.required, Validators.minLength(3)]],
      dueDate: ['', [Validators.required]],
      taskDescription: ['', [Validators.required, Validators.minLength(3)]],
      isCompleted: [false],
      createdOn: [new Date()],
      completedOn: [this.addDays(new Date(),3)],
    });
  }

  handleSaveOrUpdate(): void {
    if (this.taskForm.invalid) {
      return;
    }

    if (this.taskForm.valid) {
      const payload: TaskViewModel = { ...this.taskForm.value };

      if (this.isUpdating) {
        payload.itemId = this.task.itemId;
        payload.completedOn = new Date();
        this.taskService.updateTask(payload).subscribe((response: TaskInterface) => {
          this.saveEvent.emit(response);
          this.bsModalRef.hide();
        });
      } else {
        this.taskService.createTask(payload).subscribe((response: TaskInterface) => {
          this.saveEvent.emit(response);
          this.bsModalRef.hide();
        });
      }
    }
  }

  addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}
