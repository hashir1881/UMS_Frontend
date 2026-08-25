import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  imports: [],
  templateUrl: './page-not-found.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageNotFound {
  protected router = inject(Router);
}
