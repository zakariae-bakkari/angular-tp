import { TestBed } from '@angular/core/testing';
import { SimpleChange } from '@angular/core';
import { LifecyclePanelComponent } from './lifecycle-panel';

describe('LifecyclePanelComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifecyclePanelComponent],
    }).compileComponents();
  });

  it('should create and run ngOnInit', () => {
    const fixture = TestBed.createComponent(LifecyclePanelComponent);
    const comp = fixture.componentInstance;
    comp.title = 'Test';
    comp.version = 2;
    comp.highlight = true;
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Composant enfant');
    expect(el.textContent).toContain('Le composant a demarre');
    expect(el.textContent).toContain('Version paire');
  });

  it('should react to input changes via ngOnChanges', () => {
    const fixture = TestBed.createComponent(LifecyclePanelComponent);
    const comp = fixture.componentInstance;
    fixture.detectChanges();

    // simulate an @Input change by calling ngOnChanges with a SimpleChange
    const prev = comp.version;
    comp.version = 3;
    comp.highlight = false;
    comp.ngOnChanges({ version: new SimpleChange(prev, comp.version, false) });
    // Check the component property directly to avoid expression-changed errors
    expect(comp.changesMessage).toMatch(/version:\s*\d+\s*->\s*3/);
  });

  it('should emit destroyed message on destroy', () => {
    const fixture = TestBed.createComponent(LifecyclePanelComponent);
    const comp = fixture.componentInstance;
    let received = '';
    comp.destroyed.subscribe((m) => (received = m));
    fixture.destroy();
    expect(received).toMatch(/ngOnDestroy\(\) a nettoye le composant enfant a/);
  });
});
