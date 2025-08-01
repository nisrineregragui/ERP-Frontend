import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { config } from "./app/app.config";
import { App } from './app/app';

bootstrapApplication(App, {
  ...config,
  providers: [
    ...(config.providers || []),
    provideAnimations()
  ]
}).catch((err) => console.error(err));
