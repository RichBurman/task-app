import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskDateInput } from './task-date-input';

describe('TaskDateInput', () => {
  let component: TaskDateInput;
  let fixture: ComponentFixture<TaskDateInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDateInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskDateInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
