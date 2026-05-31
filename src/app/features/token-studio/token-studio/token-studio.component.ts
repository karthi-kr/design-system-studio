import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../../core/services/design-system.service';
import { ButtonPreviewComponent } from '../../../shared/components/button-preview/button-preview.component';
import { CardPreviewComponent } from '../../../shared/components/card-preview/card-preview.component';
import { InputPreviewComponent } from '../../../shared/components/input-preview/input-preview.component';
import { BadgePreviewComponent } from '../../badge-preview/badge-preview.component';
import { AlertPreviewComponent } from '../../alert-preview/alert-preview.component';
import { ThemeHealthComponent } from '../../theme-health/theme-health.component';
import { ExportCenterComponent } from '../../export-center/export-center.component';
import { TablePreviewComponent } from '../../table-preview/table-preview.component';
import { DialogPreviewComponent } from '../../dialog-preview/dialog-preview.component';
import { FormsModule } from '@angular/forms';
import { THEME_MARKETPLACE } from '../../../core/constants/theme-marketplace.constants';
@Component({
  selector: 'app-token-studio',
  standalone: true,
  imports: [ButtonPreviewComponent,CardPreviewComponent,InputPreviewComponent,BadgePreviewComponent,AlertPreviewComponent,ThemeHealthComponent,ExportCenterComponent,TablePreviewComponent,DialogPreviewComponent,FormsModule],
  templateUrl: './token-studio.component.html',
  styleUrl: './token-studio.component.scss'
})
export class TokenStudioComponent {
  marketplaceThemes = THEME_MARKETPLACE;
  themeName = '';
  designSystemService = inject(DesignSystemService);
  updatePrimaryColor(event: Event) {
  const color = (event.target as HTMLInputElement).value;
  this.designSystemService.updatePrimaryColor(color);
}
updateBorderRadius(event: Event) {
  const radius = Number(
    (event.target as HTMLInputElement).value
  );

  this.designSystemService.updateBorderRadius(radius);
}

toggleDarkMode() {
  this.designSystemService.toggleDarkMode();
}
updateFontSize(event: Event) {
  const size = Number(
    (event.target as HTMLInputElement).value
  );

  this.designSystemService.updateFontSize(size);
}

updateFontWeight(event: Event) {
  const weight = Number(
    (event.target as HTMLInputElement).value
  );

  this.designSystemService.updateFontWeight(weight);
}
updateSecondaryColor(event: Event) {
  const color = (event.target as HTMLInputElement).value;

  this.designSystemService.updateSecondaryColor(color);
}
updateFontFamily(event: Event) {
  const fontFamily =
    (event.target as HTMLSelectElement).value;

  this.designSystemService.updateFontFamily(fontFamily);
}
updatePreset(event: Event) {

  const preset =
    (event.target as HTMLSelectElement).value;

  this.designSystemService.updatePreset(preset);
}
saveTheme() {

  if (!this.themeName.trim()) {
    return;
  }

  this.designSystemService.saveTheme(
    this.themeName
  );

  this.themeName = '';

}
}