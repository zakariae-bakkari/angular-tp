import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle-panel',
  standalone: true,
  template: `
    <article class="panel" [class.panel-highlight]="highlight">
      <div class="panel-top">
        <div>
          <p class="eyebrow">Composant enfant</p>
          <h2>{{ title }}</h2>
        </div>

        <span class="badge">{{ highlight ? 'Version paire' : 'Version impaire' }}</span>
      </div>

      <div class="status-grid">
        <section class="status-card">
          <p class="label">ngOnInit</p>
          <p>{{ initMessage }}</p>
        </section>

        <section class="status-card">
          <p class="label">ngOnChanges</p>
          <p>{{ changesMessage }}</p>
        </section>

        <section class="status-card">
          <p class="label">Etat courant</p>
          <p>{{ stateMessage }}</p>
        </section>
      </div>
    </article>
  `,
  styleUrl: './lifecycle-panel.css',
})
export class LifecyclePanelComponent implements OnInit, OnChanges, OnDestroy {
  @Input() title = 'Panneau de demo';
  @Input() version = 1;
  @Input() highlight = false;

  @Output() destroyed = new EventEmitter<string>();

  initMessage = 'En attente du premier affichage.';
  changesMessage = 'Aucun changement recu pour le moment.';
  stateMessage = 'Le composant est visible.';

  private initializedAt = '';

  ngOnInit(): void {
    this.initializedAt = new Date().toLocaleTimeString('fr-FR');
    this.initMessage = `Le composant a demarre a ${this.initializedAt}.`;
    this.stateMessage = this.highlight
      ? 'Le panneau est mis en avant parce que la version est paire.'
      : 'Le panneau reste neutre parce que la version est impaire.';
  }

  ngOnChanges(changes: SimpleChanges): void {
    const updates: string[] = [];

    if (changes['title']) {
      const previousTitle = changes['title'].previousValue ?? '(vide)';
      const currentTitle = changes['title'].currentValue ?? '(vide)';
      updates.push(`title: "${previousTitle}" -> "${currentTitle}"`);
    }

    if (changes['version']) {
      const previousVersion = changes['version'].previousValue ?? 0;
      const currentVersion = changes['version'].currentValue ?? 0;
      updates.push(`version: ${previousVersion} -> ${currentVersion}`);
    }

    if (changes['highlight']) {
      updates.push(
        `highlight: ${changes['highlight'].previousValue ? 'true' : 'false'} -> ${changes['highlight'].currentValue ? 'true' : 'false'}`,
      );
    }

    if (updates.length > 0) {
      this.changesMessage = `Changements recus: ${updates.join(' | ')}.`;
    }

    this.stateMessage = this.highlight
      ? 'Le panneau est mis en avant parce que la version est paire.'
      : 'Le panneau reste neutre parce que la version est impaire.';
  }

  ngOnDestroy(): void {
    const destroyedAt = new Date().toLocaleTimeString('fr-FR');
    this.destroyed.emit(`ngOnDestroy() a nettoye le composant enfant a ${destroyedAt}.`);
  }
}