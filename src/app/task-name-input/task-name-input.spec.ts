import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskNameInput } from './task-name-input';

describe('TaskNameInput', () => {
  let component: TaskNameInput;
  let fixture: ComponentFixture<TaskNameInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskNameInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskNameInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
