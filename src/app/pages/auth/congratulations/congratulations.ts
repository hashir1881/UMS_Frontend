import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-congratulations',
  imports: [],
  templateUrl: './congratulations.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Congratulations {
  private route = inject(ActivatedRoute);
  protected router = inject(Router);

  marks = this.route.snapshot.queryParamMap.get('marks') ?? '0/0';
  percentage = this.route.snapshot.queryParamMap.get('percentage') ?? '0';

  constructor() {
    setTimeout(() => this.router.navigateByUrl('/login'), 4500);
  }
}
