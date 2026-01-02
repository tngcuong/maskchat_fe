// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { RouterModule } from '@angular/router';
// import { StoreModule } from '@ngrx/store';
// import { EffectsModule } from '@ngrx/effects';
// import { StoreRouterConnectingModule } from '@ngrx/router-store';
// import { StoreDevtoolsModule } from '@ngrx/store-devtools';
// import { reducers, metaReducers } from './store/reducers';
// import { AppEffects } from './store/effects/appEffect';
// import { environment } from '../env/env';
// import { AppComponent } from './app';
// import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
// import { TranslateHttpLoader } from '@ngx-translate/http-loader';
// import { HttpClient, HttpClientModule } from '@angular/common/http';

// export function HttpLoaderFactory(http: HttpClient) {
//   return new (TranslateHttpLoader as any)(http, '/translations', '.json');
// }

// @NgModule({
//   imports: [
//     AppComponent,
//     BrowserModule,
//     HttpClientModule,
//     RouterModule.forRoot([]),
//     StoreModule.forRoot(reducers, { metaReducers }),
//     EffectsModule.forRoot([AppEffects]),
//     StoreRouterConnectingModule.forRoot(),
//     !environment.production ? StoreDevtoolsModule.instrument({ maxAge: 25 }) : [],
//     TranslateModule.forRoot({
//       defaultLanguage: 'vi',
//       loader: {
//         provide: TranslateLoader,
//         useFactory: HttpLoaderFactory,
//         deps: [HttpClient]
//       }
//     })
//   ],
//   // Note: AppComponent is a standalone component and is bootstrapped via
//   // `bootstrapApplication` in `src/main.ts`. Do not add it to NgModule.bootstrap.
// })
// export class AppModule {}
