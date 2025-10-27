import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NgxMarkedTemplateService } from './ngx-marked-template.service';

@Component({
  selector: 'ngx-marked-node, [ngxMarkedNode]',
  template: `
    @for (child of children(); track $index) {
    <ng-container
      *ngTemplateOutlet="
        getTemplate(child.type) ?? defaultTpl;
        context: { $implicit: child, parent: node() }
      "
    >
    </ng-container>
    }

    <ng-template #defaultTpl let-child>
      <b>Unknown node type: {{ child.type }}</b>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
})
export class NgxMarkedNodeComponent {
  private ngxMarkedTemplateService = inject(NgxMarkedTemplateService);
  readonly node = input.required({ alias: 'ngxMarkedNode' });

  readonly children = computed(() => {
    const node = this.node() as any;

    if (node.type === 'list') {
      return node.items || [];
    }

    return node.tokens ?? [];
  });

  getTemplate(type: string) {
    return this.ngxMarkedTemplateService.getTemplate(type);
  }
}
