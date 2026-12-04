import { Component } from '@angular/core';

@Component({
  selector: 'article-comments',
  template: `
    <section class="comments">
      <h2>Comments</h2>
      @for (comment of comments; track comment.author) {
        <article><strong>{{ comment.author }}</strong><p>{{ comment.text }}</p></article>
      }
    </section>
  `,
  styles: [`
    .comments { margin-top: 20px; padding: 20px; border-radius: 16px; background: #f5f3ff; }
    article { padding: 12px 0; border-bottom: 1px solid #ddd6fe; }
    article:last-child { border: 0; }
    p { margin: 6px 0 0; }
  `],
})
export class ArticleComments {
  readonly comments = [
    { author: 'Ada', text: 'Deferrable views leave the initial bundle much lighter.' },
    { author: 'Linus', text: 'The trigger syntax is concise and easy to understand.' },
  ];
}
