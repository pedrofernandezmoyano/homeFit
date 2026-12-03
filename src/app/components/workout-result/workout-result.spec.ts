import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkoutResult } from './workout-result';

describe('WorkoutResult', () => {
  let component: WorkoutResult;
  let fixture: ComponentFixture<WorkoutResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutResult],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkoutResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
