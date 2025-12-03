import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YaziAustralia } from './yazi-australia';

describe('YaziAustralia', () => {
  let component: YaziAustralia;
  let fixture: ComponentFixture<YaziAustralia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YaziAustralia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YaziAustralia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
