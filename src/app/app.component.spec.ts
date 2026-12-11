import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents();
  });

  it('creates the deploy tester with its existing title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toBe('Angular Azure Deploy Tester');
  });

  it('renders the existing welcome page and resource links', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Welcome to Angular Azure Deploy Tester!');
    expect(page.querySelector('img')?.alt).toBe('Angular Logo');
    expect(page.querySelectorAll('a')).toHaveLength(3);
  });
});
