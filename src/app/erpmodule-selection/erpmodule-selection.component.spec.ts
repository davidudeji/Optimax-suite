import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ERPModuleSelectionComponent } from './erpmodule-selection.component';

describe('ERPModuleSelectionComponent', () => {
  let component: ERPModuleSelectionComponent;
  let fixture: ComponentFixture<ERPModuleSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ERPModuleSelectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ERPModuleSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
