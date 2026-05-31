import { Component } from '@angular/core';
import { DesignSystemService } from '../../core/services/design-system.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-export-center',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './export-center.component.html',
  styleUrl: './export-center.component.scss'
})
export class ExportCenterComponent {

  selectedExport = '';
  message = '';

  constructor(
    private designSystemService: DesignSystemService
  ) {}

  downloadJson() {

    this.selectedExport = 'json';

    const tokens = this.designSystemService.tokens();

    const blob = new Blob(
      [JSON.stringify(tokens, null, 2)],
      {
        type: 'application/json'
      }
    );

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'design-tokens.json';
    a.click();
   setTimeout(() => {
  this.message = '✅ JSON Exported Successfully';
}, 100);

setTimeout(() => {
  this.message = '';
}, 3000);

    window.URL.revokeObjectURL(url);
  }

  downloadCssVariables() {

    this.selectedExport = 'css';

    const tokens = this.designSystemService.tokens();

    const css = `
:root {
  --primary-color: ${tokens.primaryColor};
  --secondary-color: ${tokens.secondaryColor};
  --border-radius: ${tokens.borderRadius}px;
  --font-size: ${tokens.fontSize}px;
  --font-weight: ${tokens.fontWeight};
}
`;

    const blob = new Blob(
      [css],
      {
        type: 'text/css'
      }
    );

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'design-tokens.css';
    a.click();
    this.message = '✅ CSS Exported Successfully';

setTimeout(() => {
  this.message = '';
}, 3000);

    window.URL.revokeObjectURL(url);
  }

  downloadScss() {

    this.selectedExport = 'scss';

    const tokens = this.designSystemService.tokens();

    const scss = `
$primary-color: ${tokens.primaryColor};
$secondary-color: ${tokens.secondaryColor};
$border-radius: ${tokens.borderRadius}px;
$font-size: ${tokens.fontSize}px;
$font-weight: ${tokens.fontWeight};
`;

    const blob = new Blob(
      [scss],
      {
        type: 'text/plain'
      }
    );

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'design-tokens.scss';
    a.click();
    this.message = '✅ SCSS Exported Successfully';

setTimeout(() => {
  this.message = '';
}, 3000);

    window.URL.revokeObjectURL(url);
  }

  importJson(event: Event) {

  const input = event.target as HTMLInputElement;

  if (!input.files?.length) {
    return;
  }

  const file = input.files[0];

  const reader = new FileReader();

  reader.onload = () => {

    const tokens = JSON.parse(
      reader.result as string
    );

    this.designSystemService.importTokens(tokens);
    this.message = '✅ Theme Imported Successfully';

setTimeout(() => {
  this.message = '';
}, 3000);

  };

  reader.readAsText(file);

}
}