import { useSearchParams } from 'react-router';
import { useService } from '../services/provider/useService';
import { GuideFlowService } from '../services/GuideFlow.service';
import { GuidesService } from '../services/Guides.service';
import type { Guide } from '../models/Guide';

export interface GuideReturn {
    guide: Guide;
    path: string;
}

/**
 * Hook to get the step that sent the user to this guide
 * @returns the guide to go back to and the path of its step, or null
 */
export const useReturnTarget = (): GuideReturn | null => {
    const [flowService, guidesService] = useService([
        GuideFlowService,
        GuidesService,
    ]);
    const [searchParams] = useSearchParams();
    const target = flowService.getReturnTarget(searchParams);
    const guide = target && guidesService.getGuideById(target.guideId);
    return guide ? { guide, path: target.path } : null;
};
