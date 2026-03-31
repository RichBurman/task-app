import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeLeft'
})
export class TimeLeftPipe implements PipeTransform {

  transform(dueDate: Date): string {
    const now = new Date();
    const secondsLeft = Math.max(0, (new Date(dueDate).getTime() - now.getTime()) / 1000);

    const timeUnits = this.calculateTimeUnits(secondsLeft); // already provided
    const formatted = this.formatTimeUnits(timeUnits);      // already provided

    return `${formatted} left`;
  }

  private calculateTimeUnits(seconds: number) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return { hours, minutes };
  }

  private formatTimeUnits(timeUnits: { hours: number; minutes: number }) {
    const hoursStr = timeUnits.hours > 0 ? `${timeUnits.hours} hour${timeUnits.hours > 1 ? 's' : ''}` : '';
    const minutesStr = timeUnits.minutes > 0 ? `${timeUnits.minutes} minute${timeUnits.minutes > 1 ? 's' : ''}` : '';
    return [hoursStr, minutesStr].filter(Boolean).join(' and ');
  }
}