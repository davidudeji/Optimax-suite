<<<<<<< HEAD
=======
window.onerror = function (message, source, lineno, colno, error) {
  alert('Error: ' + message);
};
>>>>>>> origin/main
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));
