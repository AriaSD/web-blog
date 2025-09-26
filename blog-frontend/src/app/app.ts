import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('blog-frontend');
  private readonly supportedLanguages = ['en', 'it', 'fr'];

  constructor(private readonly translate: TranslateService) {
    this.translate.addLangs(this.supportedLanguages);
    this.translate.setDefaultLang('en');

    const browserLanguageCandidates = (navigator.languages?.length
      ? navigator.languages
      : [navigator.language || 'en'])
      .map(l => l?.toLowerCase?.() || 'en')
      .map(l => l.split('-')[0]);

    const matched = browserLanguageCandidates.find(l => this.supportedLanguages.includes(l)) || 'en';
    this.translate.use(matched);
  }
}
