import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTaskStatus]',
  standalone: true
})
export class TaskStatusDirective implements OnChanges {
  @Input() isCompleted: boolean | undefined;
  @Input() dueDate: Date | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnChanges(): void {
    const currentDate = new Date();
    const newdueDate = new Date(this.dueDate || '');

    let statusText:string = '';
    let iconClass:string = '';
    let colorClass:string = '';

    if(this.isCompleted) {
      statusText = 'Completed';
      iconClass = 'bi-check2-circle';
      colorClass = 'text-bg-success';
    } else if(this.dueDate && currentDate > newdueDate) {
      statusText = 'Overdue';
      iconClass = 'bi-exclamation-triangle';
      colorClass = 'text-bg-danger';
    } else {
      statusText = 'Pending';
      iconClass = 'bi-clock';
      colorClass = 'text-bg-warning';
    }

    this.renderer.addClass(this.el.nativeElement, colorClass);
    this.el.nativeElement.innerHTML = `<i class="bi ${iconClass}"></i>`;
  }
}
