import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenStudioComponent } from './token-studio.component';

describe('TokenStudioComponent', () => {
  let component: TokenStudioComponent;
  let fixture: ComponentFixture<TokenStudioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenStudioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenStudioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
