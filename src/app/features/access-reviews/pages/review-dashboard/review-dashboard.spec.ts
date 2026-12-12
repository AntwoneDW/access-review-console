import { TestBed } from '@angular/core/testing';
import { ReviewDashboard } from './review-dashboard';

describe('ReviewDashboard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewDashboard],
    }).compileComponents();
  });

  it('renders the campaign summary and pending queue', () => {
    const fixture = TestBed.createComponent(ReviewDashboard);

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Access review campaign');

    expect(element.querySelectorAll('tbody tr')).toHaveLength(3);
  });

  it('filters review rows by search text', () => {
    const fixture = TestBed.createComponent(ReviewDashboard);

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    const search = element.querySelector<HTMLInputElement>('input[type="search"]');

    expect(search).not.toBeNull();

    search!.value = 'Maya Chen';
    search!.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    expect(element.querySelectorAll('tbody tr')).toHaveLength(1);

    expect(element.querySelector('tbody')?.textContent).toContain('Maya Chen');
  });

  it('records an approval and announces the state change', () => {
    const fixture = TestBed.createComponent(ReviewDashboard);

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    const approveButton = element.querySelector<HTMLButtonElement>('.action--approve');

    expect(approveButton).not.toBeNull();

    approveButton!.click();
    fixture.detectChanges();

    expect(element.querySelector('.activity-message')?.textContent).toContain('was approved');

    expect(element.querySelectorAll('tbody tr')).toHaveLength(2);
  });
});
