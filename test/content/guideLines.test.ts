import { describe, expect, it } from 'vitest';
import { BASES, FOLDS } from '../../src/content/basics/index.ts';
import { GUIDES } from '../../src/content/guides/index.ts';

/** The text sends the reader to a line that an earlier step folded */
const USES_EARLIER_FOLD =
    /to the middle line|nearest line|middle of the X, then|corners to the center/i;

/** The frog base: the middle line is the folded edge of the squashed flap, and it is drawn as an edge */
const FROG_BASE_STEPS = [18, 22, 25, 28];
/** After the frog base the flaps are smooth, and the middle line is the open slit between them */
const NARROW_FROG_BASE_STEPS = [31, 33, 35, 37];

/** The middle line here already shows, mostly as the open slit between two flaps */
const LINE_IS_AN_EDGE = [
    'crane step 15',
    'crane step 17',
    ...['frog-base', 'lily', 'classic-frog'].flatMap((id) =>
        FROG_BASE_STEPS.map((step) => `${id} step ${step}`)
    ),
    ...['lily', 'classic-frog'].flatMap((id) =>
        NARROW_FROG_BASE_STEPS.map((step) => `${id} step ${step}`)
    ),
];

const steps = [...GUIDES, ...FOLDS, ...BASES].flatMap((guide) =>
    guide.steps.map((step, index) => ({
        id: `${guide.id} step ${index + 1}`,
        step,
        index,
    }))
);
const guided = steps.filter(
    ({ id, step, index }) =>
        index > 0 &&
        USES_EARLIER_FOLD.test(step.instruction.en) &&
        !LINE_IS_AN_EDGE.includes(id)
);

describe('guide lines', () => {
    it('should find steps that use an earlier fold', () => {
        expect(guided.length).toBeGreaterThan(0);
    });

    it.each(guided)('$id should show the earlier fold', ({ step }) => {
        expect(step.diagram.shapes.map(({ kind }) => kind)).toContain('crease');
    });

    it('should keep finished models free of guide lines', () => {
        [...GUIDES, ...FOLDS, ...BASES].forEach((guide) => {
            const last = guide.steps[guide.steps.length - 1];

            [guide.cover, last.diagram].forEach(({ shapes }) =>
                expect(shapes.some(({ kind }) => kind === 'crease')).toBe(false)
            );
        });
    });
});
