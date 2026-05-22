export class TaskViewModel {
  itemId: number = 0;
  taskName: string = '';
  taskDescription: string = '';
  dueDate: Date = new Date();
  createdOn: Date = new Date();
  isCompleted: boolean = false;
  tags: string  = '';
  completedOn: Date = new Date();
}
