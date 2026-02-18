import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SuggestionListComponent } from './features/suggestions/suggestion-list/suggestion-list.component';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';

@NgModule({
  declarations: [
    AppComponent,
    SuggestionListComponent,
    SuggestionFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
