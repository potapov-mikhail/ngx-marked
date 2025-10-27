import { Injectable, TemplateRef } from '@angular/core';

export interface NgxMarkedTemplates {
  [type: string]: TemplateRef<any>;
}

@Injectable({ providedIn: 'root' })
export class NgxMarkedTemplateService {
  templates: NgxMarkedTemplates = {};

  setTemplates(templates: NgxMarkedTemplates) {
    this.templates = templates;
  }

  getTemplate(type: string): TemplateRef<any> | undefined {
    return this.templates[type];
  }
}
