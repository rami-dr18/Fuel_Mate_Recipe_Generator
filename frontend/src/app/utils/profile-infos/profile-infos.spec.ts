import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileInfos } from './profile-infos';

describe('ProfileInfos', () => {
  let component: ProfileInfos;
  let fixture: ComponentFixture<ProfileInfos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileInfos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileInfos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
