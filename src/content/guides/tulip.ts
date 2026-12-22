// Made by scripts/guides/build.mjs from models/tulip.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const tulip: Guide = {
    id: 'tulip',
    name: {
        en: 'Tulip',
        he: 'צבעוני',
    },
    description: {
        en: 'A tulip flower in four folds. Make a few in different colors.',
        he: 'פרח צבעוני בארבעה קיפולים. הכינו כמה בצבעים שונים.',
    },
    coverAlt: {
        en: 'A folded paper tulip with three pointed petals.',
        he: 'צבעוני מנייר מקופל עם שלושה עלי כותרת מחודדים.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'dots',
    paperColor: '#E58A9A',
    flapColor: '#D86F82',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
    ],
    cover: {
        scale: 248,
        origin: [200, 274],
        shapes: [
            { kind: 'poly', points: [[0.47, 0.53], [0, 1], [-0.47, 0.53], [-0.47, 0.322], [0, 0], [0.47, 0.322]], face: 'front' },
            { kind: 'poly', points: [[0, 0], [-0.36, 0.933], [-0.47, 0.685], [-0.47, 0.322]], face: 'flap' },
            { kind: 'poly', points: [[0.47, 0.685], [0.36, 0.933], [0, 0], [0.47, 0.322]], face: 'flap' },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the bottom corner up to the top corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה התחתונה אל הפינה העליונה.',
            },
            tip: {
                en: 'a triangle, point up',
                he: 'משולש, הקצה למעלה',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrow', from: [0, -0.88], to: [0, 0.88], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left corner up, so its point stands beside the top point.',
                he: 'קפלו את הפינה השמאלית כלפי מעלה, כך שהקצה שלה יעמוד ליד הקצה העליון.',
            },
            tip: {
                en: 'the fold starts in the middle of the bottom',
                he: 'הקיפול מתחיל באמצע התחתית',
            },
            diagram: {
                scale: 174,
                origin: [200, 235],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, 1], [-1, 0]], face: 'front' },
                    { kind: 'valley', from: [0.041, -0.028], to: [-0.634, 0.435] },
                    { kind: 'arrow', from: [-0.916, 0.024], to: [-0.352, 0.845], bend: -0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the right corner up in the same way.',
                he: 'קפלו באותו אופן את הפינה הימנית כלפי מעלה.',
            },
            tip: {
                en: 'three petals now',
                he: 'עכשיו יש שלושה עלי כותרת',
            },
            diagram: {
                scale: 174,
                origin: [165, 235],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, 1], [-0.593, 0.407], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [-0.36, 0.933], [-0.593, 0.407]], face: 'flap' },
                    { kind: 'valley', from: [-0.041, -0.028], to: [0.634, 0.435] },
                    { kind: 'arrow', from: [0.916, 0.024], to: [0.352, 0.845], bend: 0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two side corners a little behind.',
                he: 'קפלו מעט לאחור את שתי הפינות הצדדיות.',
            },
            tip: {
                en: 'a slimmer flower',
                he: 'פרח צר יותר',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0.593, 0.407], [0, 1], [-0.593, 0.407], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [-0.36, 0.933], [-0.593, 0.407]], face: 'flap' },
                    { kind: 'poly', points: [[0.593, 0.407], [0.36, 0.933], [0, 0]], face: 'flap' },
                    { kind: 'mountain', from: [-0.47, 0.272], to: [-0.47, 0.735] },
                    { kind: 'arrowBehind', from: [-0.578, 0.409], to: [-0.362, 0.409], bend: -0.5 },
                    { kind: 'mountain', from: [0.47, 0.272], to: [0.47, 0.735] },
                    { kind: 'arrowBehind', from: [0.578, 0.409], to: [0.362, 0.409], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Your tulip is ready. Fold a green kite base for a stem, and slide the flower on top.',
                he: 'הצבעוני מוכן. קפלו בסיס עפיפון ירוק בשביל גבעול, והכניסו את הפרח מעליו.',
            },
            tip: {
                en: 'a bunch for someone',
                he: 'זר בשביל מישהו',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0.47, 0.53], [0, 1], [-0.47, 0.53], [-0.47, 0.322], [0, 0], [0.47, 0.322]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [-0.36, 0.933], [-0.47, 0.685], [-0.47, 0.322]], face: 'flap' },
                    { kind: 'poly', points: [[0.47, 0.685], [0.36, 0.933], [0, 0], [0.47, 0.322]], face: 'flap' },
                ],
            },
        },
    ],
};
