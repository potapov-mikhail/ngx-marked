import { Injectable, signal } from '@angular/core';
import { Marked, Tokens, TokensList } from 'marked';

@Injectable()
export class NgxMarkedService {
  private buffer = '';
  private marked = new Marked();
  readonly ast = signal<TokensList | undefined>(undefined);

  white(chunk: string) {
    this.buffer += chunk;
    this.ast.set(this.wrap(this.marked.lexer(this.buffer)));
  }

  clear() {
    this.buffer = '';
    this.ast.set(undefined);
  }

  private wrap(src: TokensList): TokensList {
    const root: Tokens.Generic = {
      type: 'root',
      raw: 'root',
      tokens: src,
    };

    const rootList: TokensList = [root] as TokensList;
    rootList.links = src.links;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    delete src.links;
    return rootList;
  }
}
