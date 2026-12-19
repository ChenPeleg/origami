import { useId } from 'react';
import type { Guide } from '../../models/Guide';
import { useService } from '../../services/provider/useService';
import { GuideProgressService } from '../../services/GuideProgress.service';
import { GuideGrid } from '../guide/GuideGrid';

export interface BasicsSectionProps {
    title: string;
    description: string;
    guides: Guide[];
}

/**
 * BasicsSection is one titled group of basics: the types of folds, or the bases.
 */
export function BasicsSection({
    title,
    description,
    guides,
}: BasicsSectionProps) {
    const progressService = useService(GuideProgressService);
    const titleId = useId();

    return (
        <section aria-labelledby={titleId} className="mb-16">
            <h2
                id={titleId}
                className="font-display m-0 text-[36px] leading-[1.1] font-normal"
            >
                {title}
            </h2>
            <p className="text-muted mt-1.5 mb-8 max-w-[52ch]">{description}</p>
            <GuideGrid
                guides={guides}
                resumeSteps={progressService.getResumeSteps()}
                headingLevel="h3"
            />
        </section>
    );
}
