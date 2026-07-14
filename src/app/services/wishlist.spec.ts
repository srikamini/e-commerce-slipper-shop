import { TestBed } from '@angular/core/testing';

import { Wishlist } from './wishlist.services';

describe('Wishlist', () => {
  let service: Wishlist;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Wishlist);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
