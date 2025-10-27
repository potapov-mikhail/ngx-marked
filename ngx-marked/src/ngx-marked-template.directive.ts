import { Directive, inject, input, TemplateRef } from '@angular/core';

export type SupportedTokens =
  | 'heading'
  | 'text'
  | 'root'
  | 'paragraph'
  | 'code'
  | 'blockquote'
  | 'br'
  | 'hr'
  | 'image'
  | 'link'
  | 'space'
  | 'codespan'
  | 'def'
  | 'del'
  | 'em'
  | 'escape'
  | 'html'
  | 'list'
  | 'list_item'
  | 'strong'
  | 'table'
  | 'menu'; // CUSTOM

@Directive({
  selector: '[ngxMarkedTemplate]',
})
export class NgxMarkedTemplateDirective {
  readonly template = inject<TemplateRef<any>>(TemplateRef);
  readonly templateType = input.required<SupportedTokens>({
    alias: 'ngxMarkedTemplate',
  });
}
