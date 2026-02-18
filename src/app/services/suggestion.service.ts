import { Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion';

@Injectable({
    providedIn: 'root'
})
export class SuggestionService {
    private suggestions: Suggestion[] = [];
    private nextId = 1;

    getAll(): Suggestion[] {
        return this.suggestions;
    }

    add(suggestion: Suggestion): void {
        suggestion.id = this.nextId++;
        this.suggestions.push(suggestion);
    }
}
