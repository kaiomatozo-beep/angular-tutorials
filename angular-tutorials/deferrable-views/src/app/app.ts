import { Component } from '@angular/core';
import { ArticleComments } from './article-comments';

@Component({
  selector: 'app-root',
  imports: [ArticleComments],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
