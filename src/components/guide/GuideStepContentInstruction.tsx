import { Link } from 'react-router';
import { AppButton, AppHandNote } from '../../common';
import { useTranslate } from '../../hooks/useTranslate';

export interface GuideStepContentInstructionProps {
    instruction: string;
    /** A short handwritten hint */
    tip: string;
    /** The base this step asks for, with the link to its guide */
    base?: { name: string; to: string };
}

/**
 * GuideStepContentInstruction is the text of a folding step and its handwritten tip.
 * A step that asks for a base also links to the guide of that base.
 */
export function GuideStepContentInstruction({
    instruction,
    tip,
    base,
}: GuideStepContentInstructionProps) {
    const { t } = useTranslate();

    return (
        <>
            <p className="m-0 text-[21px] leading-normal">{instruction}</p>
            {base && (
                <AppButton
                    as={Link}
                    to={base.to}
                    variant="secondary"
                    size="sm"
                    className="mt-3"
                >
                    {t('כפתור_איך_מקפלים', { name: base.name })}
                </AppButton>
            )}
            <AppHandNote className="mt-3 origin-left -rotate-2 rtl:origin-right rtl:rotate-2">
                {tip}
            </AppHandNote>
        </>
    );
}
