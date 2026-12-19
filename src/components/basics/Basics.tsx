import { useService } from '../../services/provider/useService';
import { GuidesService } from '../../services/Guides.service';
import { useTranslate } from '../../hooks/useTranslate';
import { LayoutPageHeading } from '../layout/LayoutPageHeading';
import { BasicsSection } from './BasicsSection';

/**
 * Basics Page
 * The types of folds, and the bases that the models start from
 */
const Basics = () => {
    const guidesService = useService(GuidesService);
    const { t } = useTranslate();

    return (
        <>
            <div className="mb-[34px]">
                <LayoutPageHeading title={t('עמוד_יסודות_כותרת')} />
                <p className="text-muted mt-2 mb-0 max-w-[44ch] text-[20px]">
                    {t('עמוד_יסודות_תת_כותרת')}
                </p>
            </div>
            <BasicsSection
                title={t('יסודות_קיפולים_כותרת')}
                description={t('יסודות_קיפולים_תיאור')}
                guides={guidesService.getFolds()}
            />
            <BasicsSection
                title={t('יסודות_בסיסים_כותרת')}
                description={t('יסודות_בסיסים_תיאור')}
                guides={guidesService.getBases()}
            />
        </>
    );
};

export default Basics;
