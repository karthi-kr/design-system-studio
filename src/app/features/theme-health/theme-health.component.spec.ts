import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeHealthComponent } from './theme-health.component';

describe('ThemeHealthComponent', () => {
  let component: ThemeHealthComponent;
  let fixture: ComponentFixture<ThemeHealthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeHealthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThemeHealthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
