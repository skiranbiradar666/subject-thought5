import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThoughtDashboardComponent } from './thought-dashboard.component';

describe('ThoughtDashboardComponent', () => {
  let component: ThoughtDashboardComponent;
  let fixture: ComponentFixture<ThoughtDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThoughtDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThoughtDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
