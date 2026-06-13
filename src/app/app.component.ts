import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { LoaderService } from './core/services/loader.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    LoaderComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {

  isLoading = false;

  constructor(
    private loaderService: LoaderService
  ) {

    this.loaderService.loading$
      .subscribe(
        loading =>
          this.isLoading = loading
      );

  }

}