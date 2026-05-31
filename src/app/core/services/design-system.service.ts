import { Injectable, signal, effect } from '@angular/core';
import { DEFAULT_TOKENS } from '../constants/design-token.constants';
import { DesignToken } from '../interfaces/design-token.interface';
import { SavedTheme } from '../interfaces/saved-theme.interface';
import { INDUSTRY_PRESETS } from '../constants/industry-presets.constants';

@Injectable({
  providedIn: 'root'
})
export class DesignSystemService {

  tokens = signal<DesignToken>(
    JSON.parse(
      localStorage.getItem('design-tokens') || 'null'
    ) || DEFAULT_TOKENS
  );
  savedThemes = signal<SavedTheme[]>(
  JSON.parse(
    localStorage.getItem('saved-themes') || '[]'
  )
);

  constructor() {

    effect(() => {

      localStorage.setItem(
        'design-tokens',
        JSON.stringify(this.tokens())
      );

    });

  }

  updatePrimaryColor(color: string) {
    this.tokens.update(token => ({
      ...token,
      primaryColor: color
    }));
  }

  toggleDarkMode() {
    this.tokens.update(token => ({
      ...token,
      darkMode: !token.darkMode
    }));
  }

  updateBorderRadius(radius: number) {
    this.tokens.update(token => ({
      ...token,
      borderRadius: radius
    }));
  }

  updateFontSize(size: number) {
    this.tokens.update(token => ({
      ...token,
      fontSize: size
    }));
  }

  updateFontWeight(weight: number) {
    this.tokens.update(token => ({
      ...token,
      fontWeight: weight
    }));
  }

  updateSecondaryColor(color: string) {
    this.tokens.update(token => ({
      ...token,
      secondaryColor: color
    }));
  }

  updateFontFamily(fontFamily: string) {
    this.tokens.update(token => ({
      ...token,
      fontFamily
    }));
  }

  updatePreset(preset: string) {

    const selectedPreset =
      INDUSTRY_PRESETS[
        preset as keyof typeof INDUSTRY_PRESETS
      ];

    if (!selectedPreset) {
      return;
    }

    this.tokens.update(token => ({
      ...token,
      ...selectedPreset
    }));
  }
  saveTheme(name: string) {

  const updatedThemes = [
    ...this.savedThemes(),
    {
      name,
      tokens: this.tokens()
    }
  ];

  this.savedThemes.set(updatedThemes);

  localStorage.setItem(
    'saved-themes',
    JSON.stringify(updatedThemes)
  );

}

  resetTokens() {
  localStorage.removeItem('design-tokens');
  this.tokens.set(DEFAULT_TOKENS);
}
importTokens(tokens: DesignToken) {
  this.tokens.set(tokens);
}
loadTheme(themeName: string) {

  const theme = this.savedThemes().find(
    t => t.name === themeName
  );

  if (!theme) {
    return;
  }

  this.tokens.set(theme.tokens);

}
deleteTheme(themeName: string) {

  const updatedThemes =
    this.savedThemes().filter(
      theme => theme.name !== themeName
    );

  this.savedThemes.set(updatedThemes);

  localStorage.setItem(
    'saved-themes',
    JSON.stringify(updatedThemes)
  );

}

applyMarketplaceTheme(theme: any) {

  this.tokens.update(token => ({
    ...token,
    primaryColor: theme.primaryColor,
    secondaryColor: theme.secondaryColor
  }));

}
}