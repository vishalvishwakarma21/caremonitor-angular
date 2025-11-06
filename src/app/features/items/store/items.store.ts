import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { ItemsService } from '../../../core/services/items.service';
import { tap, catchError, of } from 'rxjs';

export interface ItemsState { items: any[]; loading: boolean; error: string | null; }

@Injectable()
export class ItemsStore extends ComponentStore<ItemsState> {
  constructor(private itemsService: ItemsService) {
    super({ items: [], loading: false, error: null });
  }

  readonly items$ = this.select(state => state.items);
  readonly loading$ = this.select(state => state.loading);
  readonly error$ = this.select(state => state.error);

  readonly loadItems = this.effect(() => {
    this.patchState({ loading: true, error: null });
    return this.itemsService.getItems().pipe(
      tap({
        next: (items) => this.patchState({ items, loading: false }),
        error: (err) => this.patchState({ error: err.message || 'Error', loading: false })
      }),
      catchError(() => of())
    );
  });
}
