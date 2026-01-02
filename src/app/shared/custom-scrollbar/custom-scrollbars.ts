import { Component, Input, ViewChild } from '@angular/core';
import { PerfectScrollbarComponent } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-custom-scrollbars',
  templateUrl: './custom-scrollbars.html',
   standalone: true,
  imports: [CommonModule],
  styleUrls: ['./custom-scrollbars.scss']
})
export class CustomScrollbarsComponent {
  @Input() config?: PerfectScrollbarConfigInterface;
  @ViewChild(PerfectScrollbarComponent) scrollbar?: PerfectScrollbarComponent;

  @Input() disableVerticalScroll: boolean = false;
  @Input() disableHorizontalScroll: boolean = false;
  @Input() quickScroll: boolean = false;
  @Input() className: string = '';

  getScrollTop(): number {
    return this.scrollbar?.directiveRef?.geometry('y')?.x ?? 0;
  }

  getScrollLeft(): number {
    return this.scrollbar?.directiveRef?.geometry('x')?.y ?? 0;
  }

  scrollTo(targetTop: number): void {
    if (!this.scrollbar) return;

    const originalTop = this.getScrollTop();
    let iteration = 0;
    const maxIteration = 30;

    const scrollStep = () => {
      iteration++;
      if (iteration > maxIteration) return;

      const newTop = originalTop + (targetTop - originalTop) / maxIteration * iteration;
      this.scrollbar!.directiveRef!.scrollToY(newTop, 0);

      if (this.quickScroll) {
        scrollStep();
      } else {
        setTimeout(scrollStep, 20);
      }
    };

    scrollStep();
  }

  scrollToBottom(): void {
    const scrollHeight = this.scrollbar?.directiveRef?.geometry('y')?.h ?? 0;
    this.scrollTo(scrollHeight);
  }
}
