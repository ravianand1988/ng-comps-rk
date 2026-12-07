import { KeyValue } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  linkedSignal,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { COUNTRIES } from './country-select.config';

let nextId = 0;

@Component({
  imports: [],
  selector: 'app-country-select',
  styleUrl: './country-select.scss',
  templateUrl: './country-select.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountrySelect {
  public selected = model<string | string[]>('');

  protected readonly id = `country-select-${nextId++}`;
  protected readonly isOpen = signal(false);
  protected readonly activeIndex = signal(-1);

  query = signal('');
  countries = COUNTRIES;

  private readonly countryListRef =
    viewChild<ElementRef<HTMLUListElement>>('countryListRef');

  protected readonly inputValue = linkedSignal(() => this.selectedLabel());
  protected readonly activeOptionId = computed(() => {
    const i = this.activeIndex();
    return this.isOpen() && i > 0 ? this.optionId(i) : null;
  });

  public selectedLabel = computed(() => {
    const value = this.selected();

    if (!value) {
      return '';
    }

    if (Array.isArray(value)) {
      return '';
    } else {
      return this.countries[value];
    }
  });

  public hasFilteredCountries = computed(() => {
    return Object.keys(this.filteredCountries()).length > 0;
  });

  public filteredCountries = computed<KeyValue<string, string>[]>(() => {
    const q = this.query().trim().toLowerCase();

    return Object.entries(this.countries)
      .filter(
        ([code, name]) =>
          !q ||
          code.toLowerCase().includes(q) ||
          name.toLowerCase().includes(q),
      )
      .map(([key, value]) => ({ key, value }));
  });

  constructor() {
    afterRenderEffect(() => {
      const i = this.activeIndex();

      if (i < 0) {
        return;
      }

      this.countryListRef()?.nativeElement.children[i]?.scrollIntoView({
        block: 'nearest',
      });
    });
  }

  protected onInput(event: Event) {
    const text = (event.target as HTMLInputElement).value;
    this.inputValue.set(text);
    this.query.set(text);
    this.isOpen.set(true);
    this.activeIndex.set(0);
    if (!text) {
      this.selected.set('');
    }
  }

  public onKeyDown(event: KeyboardEvent) {
    const list = this.filteredCountries();
    const count = list.length;
    if (!count) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.activeIndex.update((i) => (i + 1) % count);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeIndex.update((i) => (i <= 0 ? count - 1 : i - 1));
        break;
      case 'Escape':
        if (this.isOpen()) {
          event.preventDefault();
          this.close();
        }
        break;
      case 'Enter':
        if (this.activeIndex() > 0) {
          event.preventDefault();
          const activeItem = list[this.activeIndex()];
          this.onSelect(activeItem);
        }
        break;
    }
  }

  public onQueryChange(event: Event) {
    const text = (event.target as HTMLInputElement).value;
    this.inputValue.set(text);
    this.query.set(text);
    this.activeIndex.set(0);
  }

  public onSelect(item: KeyValue<string, string>) {
    this.selected.set(item.key);
    this.inputValue.set(item.value);
    this.query.set('');
    this.activeIndex.set(-1);
  }

  protected optionId(i: number) {
    return `${this.id}-option-${i}`;
  }

  protected open() {
    this.isOpen.set(true);
  }

  protected onBlur() {
    this.close();
  }

  private close() {
    this.isOpen.set(false);
    this.inputValue.set(this.selectedLabel());
    this.query.set('');
    this.activeIndex.set(-1);
  }
}
