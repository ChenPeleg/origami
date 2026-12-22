// Made by scripts/guides/build.mjs from models/ice-cream.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { kiteBase } from '../basics/kiteBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const iceCream: Guide = {
    id: 'ice-cream',
    name: {
        en: 'Ice Cream',
        he: 'גלידה',
    },
    description: {
        en: 'An ice cream cone with two scoops, from the kite base.',
        he: 'גביע גלידה עם שני כדורים, מבסיס העפיפון.',
    },
    coverAlt: {
        en: 'A folded paper ice cream cone with layered scoops on top.',
        he: 'גביע גלידה מנייר מקופל, עם כדורי גלידה בשכבות למעלה.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#F0B7C4',
    flapColor: '#E49AAB',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 144,
        origin: [200, 130],
        shapes: [
            { kind: 'poly', points: [[-0.365, 0.12], [-0.414, 0], [0, -1], [0.414, 0], [0.365, 0.12]], face: 'front' },
            { kind: 'poly', points: [[-0.336, 0.05], [-0.365, 0.12], [0.365, 0.12], [0.336, 0.05]], face: 'back' },
            { kind: 'poly', points: [[0, 0.12], [0, 0.05], [0.336, 0.05], [0.365, 0.12]], face: 'front' },
            { kind: 'poly', points: [[0, 0.05], [0, 0.12], [-0.365, 0.12], [-0.336, 0.05]], face: 'front' },
            { kind: 'poly', points: [[0.336, 0.05], [0.365, 0.12], [0.125, 0.12], [0, 0.068], [0, 0.05]], face: 'front' },
            { kind: 'poly', points: [[0, 0.05], [0, 0.068], [-0.125, 0.12], [-0.365, 0.12], [-0.336, 0.05]], face: 'front' },
            { kind: 'poly', points: [[-0.182, 0.42], [-0.336, 0.05], [0.336, 0.05], [0.182, 0.42]], face: 'front' },
            { kind: 'poly', points: [[-0.153, 0.35], [-0.182, 0.42], [0.182, 0.42], [0.153, 0.35]], face: 'back' },
            { kind: 'poly', points: [[0.153, 0.35], [0.182, 0.42], [0, 0.42], [0, 0.35]], face: 'front' },
            { kind: 'poly', points: [[0, 0.35], [0, 0.42], [-0.182, 0.42], [-0.153, 0.35]], face: 'front' },
            { kind: 'poly', points: [[0, 0.72], [-0.153, 0.35], [0.153, 0.35]], face: 'front' },
        ],
    },
    steps: [
        ...stepsOfBase(kiteBase),
        {
            instruction: {
                en: 'Fold both upper edges to the middle line too.',
                he: 'קפלו גם את שתי הצלעות העליונות אל קו האמצע.',
            },
            tip: {
                en: 'a long thin diamond',
                he: 'מעוין ארוך וצר',
            },
            diagram: {
                scale: 118,
                origin: [200, 153],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.586, 0.414], [0, -1], [-0.586, 0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.414], [-0.586, 0.414]], face: 'front' },
                    { kind: 'poly', points: [[0.586, 0.414], [0, 0.414], [0, -1]], face: 'front' },
                    { kind: 'crease', from: [0, 0.96], to: [0, 0.454] },
                    { kind: 'valley', from: [0.019, 1.046], to: [-0.433, -0.046] },
                    { kind: 'arrow', from: [-0.54, 0.425], to: [-0.025, 0.211], bend: 0.3 },
                    { kind: 'valley', from: [-0.019, 1.046], to: [0.433, -0.046] },
                    { kind: 'arrow', from: [0.54, 0.425], to: [0.025, 0.211], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Make a small zigzag across the upper half: fold the top behind, then fold it back up a little lower.',
                he: 'עשו זיגזג קטן לרוחב החצי העליון: קפלו את החלק העליון לאחור, ואז החזירו אותו למעלה מעט נמוך יותר.',
            },
            tip: {
                en: 'the first scoop',
                he: 'הכדור הראשון',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.414, 0], [0, -1], [-0.414, 0]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.414], [-0.243, 0.414], [-0.414, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.243, 0.414], [0, 0.414], [0, -1], [0.414, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 1], [-0.414, 0], [0, 0.172]], face: 'front' },
                    { kind: 'poly', points: [[0, 1], [0, 0.172], [0.414, 0]], face: 'front' },
                    { kind: 'mountain', from: [-0.415, 0.12], to: [0.415, 0.12] },
                    { kind: 'arrowBehind', from: [0.016, 0.419], to: [0.02, -0.07], bend: 0.4 },
                    { kind: 'valley', from: [-0.444, 0.05], to: [0.444, 0.05] },
                ],
            },
        },
        {
            instruction: {
                en: 'Make one more zigzag higher up, in the same way.',
                he: 'עשו עוד זיגזג אחד גבוה יותר, באותו אופן.',
            },
            tip: {
                en: 'the second scoop',
                he: 'הכדור השני',
            },
            diagram: {
                scale: 118,
                origin: [200, 142],
                shapes: [
                    { kind: 'poly', points: [[0, 0.86], [0.336, 0.05], [-0.336, 0.05]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.86], [-0.336, 0.05], [0, 0.05]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0.86], [0, 0.05], [0.336, 0.05]], face: 'flap' },
                    { kind: 'poly', points: [[0.365, 0.12], [0.414, 0], [0, -1], [-0.414, 0], [-0.365, 0.12]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.12], [-0.365, 0.12], [-0.414, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.12], [0, -1], [0.414, 0], [0.365, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[-0.365, 0.12], [-0.414, 0], [-0.125, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[0.125, 0.12], [0.414, 0], [0.365, 0.12]], face: 'front' },
                    { kind: 'mountain', from: [-0.232, 0.42], to: [0.232, 0.42] },
                    { kind: 'arrowBehind', from: [0.016, 0.692], to: [0.02, 0.23], bend: 0.4 },
                    { kind: 'valley', from: [-0.261, 0.35], to: [0.261, 0.35] },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'here is the ice cream',
                he: 'הנה הגלידה',
            },
            diagram: {
                scale: 118,
                origin: [198, 133],
                shapes: [
                    { kind: 'poly', points: [[0, 0.72], [0.153, 0.35], [-0.153, 0.35]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.72], [-0.153, 0.35], [0, 0.35]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0.72], [0, 0.35], [0.153, 0.35]], face: 'flap' },
                    { kind: 'poly', points: [[0.182, 0.42], [0.336, 0.05], [-0.336, 0.05], [-0.182, 0.42]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.182, 0.42], [-0.336, 0.05], [0, 0.05], [0, 0.42]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0.42], [0, 0.05], [0.336, 0.05], [0.182, 0.42]], face: 'flap' },
                    { kind: 'poly', points: [[0.365, 0.12], [0.414, 0], [0, -1], [-0.414, 0], [-0.365, 0.12]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.12], [-0.365, 0.12], [-0.414, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.12], [0, -1], [0.414, 0], [0.365, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[-0.365, 0.12], [-0.414, 0], [-0.125, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[0.125, 0.12], [0.414, 0], [0.365, 0.12]], face: 'front' },
                    { kind: 'turnOver', at: [0.45, -0.55] },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw a grid on the cone and sprinkles on the scoops.',
                he: 'ציירו רשת על הגביע וסוכריות על הגלידה.',
            },
            tip: {
                en: 'what flavor is it?',
                he: 'איזה טעם זה?',
            },
            diagram: {
                scale: 144,
                origin: [200, 130],
                shapes: [
                    { kind: 'poly', points: [[-0.365, 0.12], [-0.414, 0], [0, -1], [0.414, 0], [0.365, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[-0.336, 0.05], [-0.365, 0.12], [0.365, 0.12], [0.336, 0.05]], face: 'back' },
                    { kind: 'poly', points: [[0, 0.12], [0, 0.05], [0.336, 0.05], [0.365, 0.12]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.05], [0, 0.12], [-0.365, 0.12], [-0.336, 0.05]], face: 'front' },
                    { kind: 'poly', points: [[0.336, 0.05], [0.365, 0.12], [0.125, 0.12], [0, 0.068], [0, 0.05]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.05], [0, 0.068], [-0.125, 0.12], [-0.365, 0.12], [-0.336, 0.05]], face: 'front' },
                    { kind: 'poly', points: [[-0.182, 0.42], [-0.336, 0.05], [0.336, 0.05], [0.182, 0.42]], face: 'front' },
                    { kind: 'poly', points: [[-0.153, 0.35], [-0.182, 0.42], [0.182, 0.42], [0.153, 0.35]], face: 'back' },
                    { kind: 'poly', points: [[0.153, 0.35], [0.182, 0.42], [0, 0.42], [0, 0.35]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.35], [0, 0.42], [-0.182, 0.42], [-0.153, 0.35]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.72], [-0.153, 0.35], [0.153, 0.35]], face: 'front' },
                ],
            },
        },
    ],
};
