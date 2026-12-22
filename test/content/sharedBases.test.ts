import { describe, expect, it } from 'vitest';
import { BASES, FOLDS } from '../../src/content/basics/index.ts';
import { GUIDES } from '../../src/content/guides/index.ts';
import type { Guide, GuideStep } from '../../src/models/Guide.ts';

/** They fold the base in their own way, so they keep their own steps */
const OWN_WAY = ['angelfish', 'jumping-frog', 'picture-frame'];

const baseOf = (guide: Guide) =>
    BASES.find((base) => base.id === guide.steps[0].baseId);

const usingBase = [...GUIDES, ...FOLDS, ...BASES].flatMap((guide) => {
    const base = baseOf(guide);
    return base ? [{ id: guide.id, guide, base }] : [];
});
const sharing = usingBase.filter(({ id }) => !OWN_WAY.includes(id));

/** Only the paper: no fold lines, arrows or drawing size */
const paperOf = (step: GuideStep) =>
    step.diagram.shapes.filter((shape) => shape.kind === 'poly');

const ownSteps = (guide: Guide, base: Guide) =>
    guide.steps.slice(base.steps.length - 1);

describe('shared bases', () => {
    it('should have guides that share a base', () => {
        expect(sharing.length).toBeGreaterThan(0);
    });

    it('should list only guides that use a base as exceptions', () => {
        const ids = usingBase.map(({ id }) => id);

        expect(ids).toEqual(expect.arrayContaining(OWN_WAY));
    });

    it.each(sharing)(
        '$id should read the folds of its base, not copy them',
        ({ guide, base }) => {
            base.steps.slice(0, -1).forEach((baseStep, index) => {
                const step = guide.steps[index];

                // toBe: the same object, so a pasted copy fails
                expect(step.diagram).toBe(baseStep.diagram);
                expect(step.instruction).toBe(baseStep.instruction);
                expect(step.tip).toBe(baseStep.tip);
                expect(step.baseId).toBe(base.id);
            });
            ownSteps(guide, base).forEach((step) =>
                expect(step.baseId).toBeUndefined()
            );
        }
    );

    it.each(sharing)(
        '$id should go on from the finished base',
        ({ guide, base }) => {
            const finished = base.steps[base.steps.length - 1];
            const [next] = ownSteps(guide, base);

            expect(paperOf(next)).toEqual(paperOf(finished));
        }
    );
});
