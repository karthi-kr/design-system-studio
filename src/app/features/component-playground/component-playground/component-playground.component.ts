import { Component } from '@angular/core';
import { ButtonPreviewComponent } from '../../../shared/components/button-preview/button-preview.component';
import { CardPreviewComponent } from '../../../shared/components/card-preview/card-preview.component';

@Component({
  selector: 'app-component-playground',
  imports: [ButtonPreviewComponent,CardPreviewComponent],
  templateUrl: './component-playground.component.html',
  styleUrl: './component-playground.component.scss'
})
export class ComponentPlaygroundComponent {

}
