// src/main.server.ts
import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server'; // Votre configuration serveur


const bootstrap = (context: BootstrapContext) =>

    bootstrapApplication(AppComponent, config, context);

export default bootstrap;
