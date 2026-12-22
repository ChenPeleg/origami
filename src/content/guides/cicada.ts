// Made by scripts/guides/build.mjs from models/cicada.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const cicada: Guide = {
    id: 'cicada',
    name: {
        en: 'Cicada',
        he: 'ציקדה',
    },
    description: {
        en: 'A summer insect with two big wings. An old favorite from Japan.',
        he: 'חרק של קיץ עם שתי כנפיים גדולות. אהוב ותיק מיפן.',
    },
    coverAlt: {
        en: 'A folded paper cicada with a wide head and two wings pointing down.',
        he: 'ציקדה מנייר מקופל עם ראש רחב ושתי כנפיים שפונות למטה.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'stripes',
    paperColor: '#9DB07A',
    flapColor: '#84995F',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
    ],
    cover: {
        scale: 260,
        origin: [200, 246],
        shapes: [
            { kind: 'poly', points: [[0.26, 0.74], [0.5, 0.5], [0, 0], [-0.5, 0.5], [-0.26, 0.74]], face: 'back' },
            { kind: 'poly', points: [[0.5, 0.5], [0.4, 0.6], [-0.4, 0.6], [-0.5, 0.5], [0, 0]], face: 'front' },
            { kind: 'poly', points: [[0, 0], [0, 0.376], [-0.385, 0.615], [-0.5, 0.5]], face: 'flap' },
            { kind: 'poly', points: [[0.5, 0.5], [0.385, 0.615], [0, 0.376], [0, 0]], face: 'flap' },
            { kind: 'poly', points: [[-0.385, 0.615], [-0.56, 0.1], [0, 0.376]], face: 'flap' },
            { kind: 'poly', points: [[0.56, 0.1], [0.385, 0.615], [0, 0.376]], face: 'flap' },
            { kind: 'poly', points: [[0.4, 0.6], [0, 0.2], [-0.4, 0.6]], face: 'backShade' },
            { kind: 'poly', points: [[0, 0.48], [0.26, 0.74], [-0.26, 0.74]], face: 'flap' },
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
                en: 'Fold both bottom corners up to the top corner.',
                he: 'קפלו את שתי הפינות התחתונות אל הפינה העליונה.',
            },
            tip: {
                en: 'now it is a square',
                he: 'עכשיו זה ריבוע',
            },
            diagram: {
                scale: 174,
                origin: [200, 234],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, 1], [-1, 0]], face: 'front' },
                    { kind: 'valley', from: [0.035, -0.035], to: [-0.535, 0.535] },
                    { kind: 'arrow', from: [-0.91, 0.03], to: [-0.03, 0.91], bend: 0.3 },
                    { kind: 'valley', from: [-0.035, -0.035], to: [0.535, 0.535] },
                    { kind: 'arrow', from: [0.91, 0.03], to: [0.03, 0.91], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two points down again, so they stick out below the sides.',
                he: 'קפלו את שני הקצוות שוב כלפי מטה, כך שיבלטו מתחת לצדדים.',
            },
            tip: {
                en: 'these are the wings',
                he: 'אלה הכנפיים',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [0, 1], [-0.5, 0.5], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0, 1], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 1], [0, 0]], face: 'flap' },
                    { kind: 'valley', from: [-0.427, 0.642], to: [0.042, 0.349] },
                    { kind: 'arrow', from: [-0.023, 0.939], to: [-0.516, 0.147], bend: -0.3 },
                    { kind: 'valley', from: [-0.042, 0.349], to: [0.427, 0.642] },
                    { kind: 'arrow', from: [0.023, 0.939], to: [0.516, 0.147], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top point of the front layer down.',
                he: 'קפלו את הקצה העליון של השכבה הקדמית כלפי מטה.',
            },
            tip: {
                en: 'one layer only',
                he: 'רק שכבה אחת',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [0, 1], [-0.5, 0.5], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0, 0.376], [-0.385, 0.615], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0.385, 0.615], [0, 0.376], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[-0.385, 0.615], [-0.56, 0.1], [0, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.56, 0.1], [0.385, 0.615], [0, 0.376]], face: 'flap' },
                    { kind: 'valley', from: [-0.45, 0.6], to: [0.45, 0.6] },
                    { kind: 'arrow', from: [0.016, 0.952], to: [0.016, 0.248], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the next layer down too, a little higher, so a stripe shows.',
                he: 'קפלו גם את השכבה הבאה כלפי מטה, קצת יותר גבוה, כך שיראה פס.',
            },
            tip: {
                en: 'the head',
                he: 'הראש',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0.5, 0.5], [0.4, 0.6], [-0.4, 0.6], [-0.5, 0.5], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0, 0.376], [-0.385, 0.615], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0.385, 0.615], [0, 0.376], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[-0.385, 0.615], [-0.56, 0.1], [0, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.56, 0.1], [0.385, 0.615], [0, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.4, 0.6], [0, 0.2], [-0.4, 0.6]], face: 'backShade' },
                    { kind: 'valley', from: [-0.31, 0.74], to: [0.31, 0.74] },
                    { kind: 'arrow', from: [0.016, 0.969], to: [0.016, 0.511], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Your cicada is ready. Put it on a leaf or a tree.',
                he: 'הציקדה מוכנה. שימו אותה על עלה או על עץ.',
            },
            tip: {
                en: 'can you hear it sing?',
                he: 'שומעים אותה שרה?',
            },
            diagram: {
                scale: 260,
                origin: [200, 246],
                shapes: [
                    { kind: 'poly', points: [[0.26, 0.74], [0.5, 0.5], [0, 0], [-0.5, 0.5], [-0.26, 0.74]], face: 'back' },
                    { kind: 'poly', points: [[0.5, 0.5], [0.4, 0.6], [-0.4, 0.6], [-0.5, 0.5], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0, 0.376], [-0.385, 0.615], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0.385, 0.615], [0, 0.376], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[-0.385, 0.615], [-0.56, 0.1], [0, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.56, 0.1], [0.385, 0.615], [0, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.4, 0.6], [0, 0.2], [-0.4, 0.6]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.48], [0.26, 0.74], [-0.26, 0.74]], face: 'flap' },
                ],
            },
        },
    ],
};
