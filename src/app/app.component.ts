import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(public translate: TranslateService) {
    translate.addLangs(['fr-CA', 'en-US']);
    translate.setDefaultLang('fr-CA');
    const browserLang = translate.getBrowserLang();
    if (browserLang) {
      if (browserLang.startsWith('fr')) {
        translate.use('fr-CA');
      } else {
        translate.use('en-US');
      }
    } else {
      translate.use('fr-CA');
    }
  }

  switchLang(lang: string) {
    this.translate.use(lang);
  }
}