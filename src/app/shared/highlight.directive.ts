import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',  // Set hover state to true on mouse enter
    '(mouseleave)': 'isHovered.set(false)',  // Set hover state to false on mouse leave
    '[style.border-color]': 'isHovered() ? (appHighlight() || "#38bdf8") : null',  // Apply border color based on hover state and input color
  },
})
export class HighlightDirective {
  readonly appHighlight = input('');
  protected readonly isHovered = signal(false);
}