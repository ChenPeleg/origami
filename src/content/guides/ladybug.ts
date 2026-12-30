// Made by scripts/guides/build.mjs from models/ladybug.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const ladybug: Guide = {
    id: 'ladybug',
    name: {
        en: 'Ladybug',
        he: 'פרת משה רבנו',
    },
    description: {
        en: 'A round ladybug with two wings and a little head. Draw the spots.',
        he: 'פרת משה רבנו עגולה עם שתי כנפיים וראש קטן. ציירו את הנקודות.',
    },
    coverAlt: {
        en: 'A folded paper ladybug with a split down its back and a band for the head.',
        he: 'פרת משה רבנו מנייר מקופל, עם פס לאורך הגב ורצועה לראש.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#E0726A',
    flapColor: '#CF5A52',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 260,
        origin: [200, 7],
        shapes: [
            { kind: 'poly', points: [[0.4, -0.6], [0.12, -0.88], [-0.12, -0.88], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'front' },
            { kind: 'poly', points: [[0, -0.22], [0, -0.88], [-0.12, -0.88], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22]], face: 'flap' },
            { kind: 'poly', points: [[0.4, -0.6], [0.12, -0.88], [0, -0.88], [0, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'flap' },
            { kind: 'poly', points: [[0.22, -0.22], [0.1, -0.34], [-0.1, -0.34], [-0.22, -0.22]], face: 'flap' },
            { kind: 'eye', at: [-0.08, -0.3] },
            { kind: 'eye', at: [0.08, -0.3] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side up. Fold the top corner behind, down to the bottom corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למעלה. קפלו את הפינה העליונה לאחור, אל הפינה התחתונה.',
            },
            tip: {
                en: 'a triangle, point down',
                he: 'משולש, הקצה למטה',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'front' },
                    { kind: 'mountain', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrowBehind', from: [0.066, 0.88], to: [0.066, -0.88], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down to the bottom corner.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, אל הפינה התחתונה.',
            },
            tip: {
                en: 'these are the wings',
                he: 'אלה הכנפיים',
            },
            diagram: {
                scale: 174,
                origin: [200, 66],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, -1], [-1, 0]], face: 'front' },
                    { kind: 'valley', from: [0.035, 0.035], to: [-0.535, -0.535] },
                    { kind: 'arrow', from: [-0.91, -0.03], to: [-0.03, -0.91], bend: 0.3 },
                    { kind: 'valley', from: [-0.035, 0.035], to: [0.535, -0.535] },
                    { kind: 'arrow', from: [0.91, -0.03], to: [0.03, -0.91], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top point down a little.',
                he: 'קפלו את החוד העליון מעט כלפי מטה.',
            },
            tip: {
                en: 'just the tip',
                he: 'רק הקצה',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [-0.5, -0.5], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0, -1], [-0.5, -0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [0, 0]], face: 'flap' },
                    { kind: 'valley', from: [-0.15, -0.1], to: [0.15, -0.1] },
                    { kind: 'arrow', from: [0.016, -0.012], to: [0.016, -0.188], bend: -0.6 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top edge down once more.',
                he: 'קפלו את הקצה העליון כלפי מטה פעם נוספת.',
            },
            tip: {
                en: 'this is the head',
                he: 'זה הראש',
            },
            diagram: {
                scale: 248,
                origin: [200, 14],
                shapes: [
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [-0.5, -0.5], [-0.1, -0.1], [0.1, -0.1]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.1], [0, -1], [-0.5, -0.5], [-0.1, -0.1]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [0, -0.1], [0.1, -0.1]], face: 'flap' },
                    { kind: 'poly', points: [[0.1, -0.1], [0, -0.2], [-0.1, -0.1]], face: 'flap' },
                    { kind: 'valley', from: [-0.27, -0.22], to: [0.27, -0.22] },
                    { kind: 'arrow', from: [0.016, -0.111], to: [0.016, -0.329], bend: -0.6 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right corners behind.',
                he: 'קפלו את הפינה השמאלית ואת הפינה הימנית לאחור.',
            },
            tip: {
                en: 'make it round',
                he: 'עושים אותה עגולה',
            },
            diagram: {
                scale: 248,
                origin: [200, -1],
                shapes: [
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [-0.5, -0.5], [-0.22, -0.22], [0.22, -0.22]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.22], [0, -1], [-0.5, -0.5], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, -0.5], [0, -1], [0, -0.22], [0.22, -0.22]], face: 'flap' },
                    { kind: 'poly', points: [[0.22, -0.22], [0.1, -0.34], [-0.1, -0.34], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'mountain', from: [-0.4, -0.65], to: [-0.4, -0.35] },
                    { kind: 'arrowBehind', from: [-0.488, -0.5], to: [-0.312, -0.5], bend: -0.5 },
                    { kind: 'mountain', from: [0.4, -0.65], to: [0.4, -0.35] },
                    { kind: 'arrowBehind', from: [0.488, -0.5], to: [0.312, -0.5], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corner behind.',
                he: 'קפלו את הפינה התחתונה לאחור.',
            },
            tip: {
                en: 'all round now',
                he: 'עכשיו היא עגולה',
            },
            diagram: {
                scale: 248,
                origin: [200, -1],
                shapes: [
                    { kind: 'poly', points: [[0.4, -0.6], [0, -1], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.22], [0, -1], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'poly', points: [[0.4, -0.6], [0, -1], [0, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'flap' },
                    { kind: 'poly', points: [[0.22, -0.22], [0.1, -0.34], [-0.1, -0.34], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'mountain', from: [-0.17, -0.88], to: [0.17, -0.88] },
                    { kind: 'arrowBehind', from: [0.016, -0.986], to: [0.016, -0.774], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw two eyes on the head and black spots on the wings.',
                he: 'ציירו שתי עיניים על הראש ונקודות שחורות על הכנפיים.',
            },
            tip: {
                en: 'how many spots?',
                he: 'כמה נקודות?',
            },
            diagram: {
                scale: 260,
                origin: [200, 7],
                shapes: [
                    { kind: 'poly', points: [[0.4, -0.6], [0.12, -0.88], [-0.12, -0.88], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.22], [0, -0.88], [-0.12, -0.88], [-0.4, -0.6], [-0.4, -0.4], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'poly', points: [[0.4, -0.6], [0.12, -0.88], [0, -0.88], [0, -0.22], [0.22, -0.22], [0.4, -0.4]], face: 'flap' },
                    { kind: 'poly', points: [[0.22, -0.22], [0.1, -0.34], [-0.1, -0.34], [-0.22, -0.22]], face: 'flap' },
                    { kind: 'eye', at: [-0.08, -0.3] },
                    { kind: 'eye', at: [0.08, -0.3] },
                ],
            },
        },
    ],
};
