import type { Guide, GuideStep } from '../../models/Guide';

/**
 * The folds of a base, to start a model with. Every model that uses a base
 * reads them from the base's own guide, so a fix there reaches all of them.
 * The last step is left out: it only shows the finished base.
 */
export const stepsOfBase = (base: Guide): GuideStep[] =>
    base.steps.slice(0, -1).map((step) => ({ ...step, baseId: base.id }));
