import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputPreviewComponent } from './input-preview.component';

describe('InputPreviewComponent', () => {
  let component: InputPreviewComponent;
  let fixture: ComponentFixture<InputPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputPreviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
