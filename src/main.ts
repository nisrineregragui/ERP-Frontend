import { bootstrapApplication } from '@angular/platform-browser';
import { config } from "./app/app.config";
import { App } from './app/app';
import { HttpClientModule } from '@angular/common/http';

bootstrapApplication(App, config)
  .catch((err) => console.error(err));
