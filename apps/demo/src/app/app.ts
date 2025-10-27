import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgxMarked, NgxMarkedService } from '@ngx-marked';

const example = `# Markdown syntax guide\n## Headers`;

@Component({
  imports: [NgxMarked],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [NgxMarkedService],
})
export class App {
  private ngxMarkedService = inject(NgxMarkedService);

  constructor() {
    this.startStream();
  }

  private startStream() {
    const allText = example;
    const chunks: string[] = [];
    let current = 0;

    while (current < allText.length) {
      const chunkLen = Math.floor(Math.random() * 31) + 10;
      chunks.push(allText.slice(current, current + chunkLen));
      current += chunkLen;
    }

    if (current < allText.length - 1) {
      chunks.push(allText.slice(current));
    }

    let chunkIndex = 0;

    this.ngxMarkedService.clear();
    const write = () => {
      setTimeout(() => {
        if (chunkIndex < chunks.length) {
          this.ngxMarkedService.white(chunks[chunkIndex]);

          chunkIndex++;
          write();
        }
      }, 100);
    };

    setTimeout(() => {
      write();
    }, 100);
  }
}
