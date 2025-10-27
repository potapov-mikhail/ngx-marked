import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  untracked,
  viewChildren,
} from '@angular/core';
import { NgxMarkedService } from '../ngx-marked.service';
import {
  NgxMarkedTemplates,
  NgxMarkedTemplateService,
} from '../ngx-marked-template.service';
import { NgxMarkedTemplateDirective } from '../ngx-marked-template.directive';
import { NgxMarkedNodeComponent } from '../ngx-marked-node.component';

@Component({
  selector: 'ngx-marked',
  imports: [NgxMarkedNodeComponent, NgxMarkedTemplateDirective],
  templateUrl: './ngx-marked.html',
  styleUrl: './ngx-marked.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxMarked {
  private ngMarkedService = inject(NgxMarkedService);
  private ngxMarkedTemplateService = inject(NgxMarkedTemplateService);
  private queryTemplates = viewChildren(NgxMarkedTemplateDirective);

  readonly ast = this.ngMarkedService.ast;

  constructor() {
    effect(() => {
      const _templates = this.queryTemplates();
      const ngxMarkedTemplates: NgxMarkedTemplates = {};

      untracked(() => {
        for (const directive of _templates) {
          ngxMarkedTemplates[directive.templateType()] = directive.template;
        }

        this.ngxMarkedTemplateService.setTemplates(ngxMarkedTemplates);
      });
    });
  }
}
