import { Link } from 'react-router';
import { AppHandNote } from '../../common';
import { useTranslate } from '../../hooks/useTranslate';

export interface GuideStepContentInstructionProps {
    instruction: string;
    /** A short handwritten hint */
    tip: string;
    /** The base this step is a part of, with the link to its guide */
    base?: { name: string; to: string };
}

/**
 * GuideStepContentInstruction is the text of a folding step and its handwritten tip.
 * A step that is part of a base is labelled with it; the label links to the base guide.
 */
export function GuideStepContentInstruction({
    instruction,
    tip,
    base,
}: GuideStepContentInstructionProps) {
    const { t } = useTranslate();

    return (
        <>
            {base && (
                <Link
                    to={base.to}
                    className="text-coral inline-flex min-h-11 items-center text-[16px] font-semibold underline-offset-4 hover:underline"
                >
                    {t('שלב_מכינים_בסיס', { name: base.name })}
                </Link>
            )}
            <p className="m-0 text-[21px] leading-normal">{instruction}</p>
            <AppHandNote className="mt-3 origin-left -rotate-2 rtl:origin-right rtl:rotate-2">
                {tip}
            </AppHandNote>
        </>
    );
}
