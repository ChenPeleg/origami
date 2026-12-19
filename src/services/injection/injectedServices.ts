import type { ServiceInjectionMethod } from '../provider/ServiceResolverClass';
import { LocalStorageService } from '../LocalStorage.service.ts';
import { TranslationService } from '../Translation.service.ts';
import { WindowService } from '../Window.service.ts';
import { GuidesService } from '../Guides.service.ts';
import { GuideProgressService } from '../GuideProgress.service.ts';
import { GuideFlowService } from '../GuideFlow.service.ts';
import { FoldDiagramService } from '../FoldDiagram.service.ts';
import { PageService } from '../Page.service.ts';

export const injectedServices: ServiceInjectionMethod[] = [
    TranslationService,
    LocalStorageService,
    WindowService,
    GuidesService,
    GuideProgressService,
    GuideFlowService,
    FoldDiagramService,
    PageService,
];
