import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayPlanner } from './day-planner';

describe('DayPlanner', () => {
  let component: DayPlanner;
  let fixture: ComponentFixture<DayPlanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayPlanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayPlanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
