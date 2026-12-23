// Made by scripts/guides/build.mjs from models/mushroom.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const mushroom: Guide = {
    id: 'mushroom',
    name: {
        en: 'Mushroom',
        he: 'פטרייה',
    },
    description: {
        en: 'A mushroom with a big cap and a short stem. Draw dots on the cap.',
        he: 'פטרייה עם כובע גדול ורגל קצרה. ציירו נקודות על הכובע.',
    },
    coverAlt: {
        en: 'A folded paper mushroom with a wide pointed cap over a short stem.',
        he: 'פטרייה מנייר מקופל עם כובע רחב ומחודד מעל רגל קצרה.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'dots',
    paperColor: '#E58A7A',
    flapColor: '#D67060',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 260,
        origin: [200, 62],
        shapes: [
            { kind: 'poly', points: [[0.45, -0.27], [0.45, -0.55], [0.22, -0.78], [-0.22, -0.78], [-0.45, -0.55], [-0.45, -0.27], [-0.05, 0.1], [0.05, 0.1]], face: 'back' },
            { kind: 'poly', points: [[-0.45, -0.55], [0.1, 0], [0, 0.1], [-0.05, 0.1], [-0.45, -0.27]], face: 'front' },
            { kind: 'poly', points: [[0, 0.1], [-0.1, 0], [0.45, -0.55], [0.45, -0.27], [0.05, 0.1]], face: 'front' },
            { kind: 'poly', points: [[0.45, -0.35], [0.45, -0.27], [0.05, 0.1], [-0.05, 0.1], [-0.45, -0.27], [-0.45, -0.35]], face: 'front' },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the left and right corners in, so they cross a little past the middle.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה השמאלית ואת הפינה הימנית פנימה, כך שיעברו מעט את האמצע.',
            },
            tip: {
                en: 'they overlap',
                he: 'הן חופפות',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [-0.45, -0.6], to: [-0.45, 0.6] },
                    { kind: 'arrow', from: [-0.934, 0], to: [0.034, 0], bend: 0.3 },
                    { kind: 'valley', from: [0.45, -0.6], to: [0.45, 0.6] },
                    { kind: 'arrow', from: [0.934, 0], to: [-0.034, 0], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner down, so the top edge is straight.',
                he: 'קפלו את הפינה העליונה כלפי מטה, כך שהקצה העליון יהיה ישר.',
            },
            tip: {
                en: 'a house shape',
                he: 'צורה של בית',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.45, 0.55], [0.45, -0.55], [0, -1], [-0.45, -0.55], [-0.45, 0.55]], face: 'back' },
                    { kind: 'poly', points: [[-0.45, -0.55], [0.1, 0], [-0.45, 0.55]], face: 'front' },
                    { kind: 'poly', points: [[0.45, 0.55], [-0.1, 0], [0.45, -0.55]], face: 'front' },
                    { kind: 'valley', from: [-0.5, 0.55], to: [0.5, 0.55] },
                    { kind: 'arrow', from: [0.025, 0.946], to: [0.025, 0.154], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top part down, all layers together.',
                he: 'קפלו את החלק העליון כלפי מטה, כל השכבות יחד.',
            },
            tip: {
                en: 'this will be the cap',
                he: 'זה יהיה הכובע',
            },
            diagram: {
                scale: 124,
                origin: [200, 122],
                shapes: [
                    { kind: 'poly', points: [[0.45, 0.55], [0.45, -0.55], [0, -1], [-0.45, -0.55], [-0.45, 0.55]], face: 'back' },
                    { kind: 'poly', points: [[-0.45, -0.55], [0.1, 0], [-0.45, 0.55]], face: 'front' },
                    { kind: 'poly', points: [[0.45, 0.55], [-0.1, 0], [0.45, -0.55]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.1], [0.45, 0.55], [-0.45, 0.55]], face: 'front' },
                    { kind: 'valley', from: [-0.5, 0.1], to: [0.5, 0.1] },
                    { kind: 'arrow', from: [0.025, 0.51], to: [0.025, -0.31], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'now the other side',
                he: 'עכשיו הצד השני',
            },
            diagram: {
                scale: 225,
                origin: [189, 49],
                shapes: [
                    { kind: 'poly', points: [[0.45, 0.1], [0.45, -0.55], [0, -1], [-0.45, -0.55], [-0.45, 0.1]], face: 'back' },
                    { kind: 'poly', points: [[-0.45, -0.55], [0.1, 0], [0, 0.1], [-0.45, 0.1]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.1], [-0.1, 0], [0.45, -0.55], [0.45, 0.1]], face: 'front' },
                    { kind: 'poly', points: [[0.45, -0.35], [0.45, 0.1], [-0.45, 0.1], [-0.45, -0.35]], face: 'flap' },
                    { kind: 'turnOver', at: [0.55, -0.6] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down, so they meet in the middle.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'a pointed cap',
                he: 'כובע מחודד',
            },
            diagram: {
                scale: 218,
                origin: [200, 56],
                shapes: [
                    { kind: 'poly', points: [[-0.45, 0.1], [-0.45, -0.55], [0, -1], [0.45, -0.55], [0.45, 0.1]], face: 'front' },
                    { kind: 'valley', from: [-0.013, 0.134], to: [-0.487, -0.304] },
                    { kind: 'arrow', from: [-0.426, 0.078], to: [-0.101, -0.273], bend: 0.3 },
                    { kind: 'valley', from: [0.013, 0.134], to: [0.487, -0.304] },
                    { kind: 'arrow', from: [0.426, 0.078], to: [0.101, -0.273], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom point up a little.',
                he: 'קפלו את החוד התחתון מעט כלפי מעלה.',
            },
            tip: {
                en: 'a flat bottom',
                he: 'תחתית שטוחה',
            },
            diagram: {
                scale: 218,
                origin: [200, 52],
                shapes: [
                    { kind: 'poly', points: [[-0.45, -0.27], [-0.45, -0.55], [0, -1], [0.45, -0.55], [0.45, -0.27], [0.05, 0.1], [-0.05, 0.1]], face: 'front' },
                    { kind: 'poly', points: [[-0.45, -0.27], [-0.081, -0.299], [-0.05, 0.1]], face: 'flap' },
                    { kind: 'poly', points: [[0.05, 0.1], [0.081, -0.299], [0.45, -0.27]], face: 'flap' },
                    { kind: 'valley', from: [-0.27, -0.78], to: [0.27, -0.78] },
                    { kind: 'arrow', from: [0.016, -0.974], to: [0.016, -0.586], bend: -0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'here is the mushroom',
                he: 'הנה הפטרייה',
            },
            diagram: {
                scale: 218,
                origin: [189, 76],
                shapes: [
                    { kind: 'poly', points: [[-0.45, -0.27], [-0.45, -0.55], [-0.22, -0.78], [0.22, -0.78], [0.45, -0.55], [0.45, -0.27], [0.05, 0.1], [-0.05, 0.1]], face: 'front' },
                    { kind: 'poly', points: [[-0.45, -0.27], [-0.081, -0.299], [-0.05, 0.1]], face: 'flap' },
                    { kind: 'poly', points: [[0.05, 0.1], [0.081, -0.299], [0.45, -0.27]], face: 'flap' },
                    { kind: 'poly', points: [[-0.22, -0.78], [0, -0.56], [0.22, -0.78]], face: 'backShade' },
                    { kind: 'turnOver', at: [0.55, -0.6] },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw dots on the cap.',
                he: 'ציירו נקודות על הכובע.',
            },
            tip: {
                en: 'big ones and small ones',
                he: 'גדולות וקטנות',
            },
            diagram: {
                scale: 260,
                origin: [200, 62],
                shapes: [
                    { kind: 'poly', points: [[0.45, -0.27], [0.45, -0.55], [0.22, -0.78], [-0.22, -0.78], [-0.45, -0.55], [-0.45, -0.27], [-0.05, 0.1], [0.05, 0.1]], face: 'back' },
                    { kind: 'poly', points: [[-0.45, -0.55], [0.1, 0], [0, 0.1], [-0.05, 0.1], [-0.45, -0.27]], face: 'front' },
                    { kind: 'poly', points: [[0, 0.1], [-0.1, 0], [0.45, -0.55], [0.45, -0.27], [0.05, 0.1]], face: 'front' },
                    { kind: 'poly', points: [[0.45, -0.35], [0.45, -0.27], [0.05, 0.1], [-0.05, 0.1], [-0.45, -0.27], [-0.45, -0.35]], face: 'front' },
                ],
            },
        },
    ],
};
