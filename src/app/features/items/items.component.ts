import { Component } from '@angular/core';
import { ItemsStore } from './store/items.store';

@Component({
  selector: 'app-items',
  template: `
  <div style="padding:20px">
    <mat-card>
      <h3>Items</h3>
      <mat-progress-spinner *ngIf="(loading$ | async)" diameter="36" mode="indeterminate"></mat-progress-spinner>
      <mat-list *ngIf="!(loading$ | async)">
        <mat-list-item *ngFor="let it of (items$ | async)">{{ it.name }} - {{ it.description }}</mat-list-item>
      </mat-list>
      <div *ngIf="(error$ | async) as err">Error: {{err}}</div>
    </mat-card>
  </div>
  `
})
export class ItemsComponent {
  items$ = this.itemsStore.items$;
  loading$ = this.itemsStore.loading$;
  error$ = this.itemsStore.error$;
  constructor(private itemsStore: ItemsStore) { this.itemsStore.loadItems(); }
}
