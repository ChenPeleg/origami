// Made by scripts/guides/build.mjs from models/dog.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const dog: Guide = {
    id: 'dog',
    name: {
        en: 'Dog',
        he: 'כלב',
    },
    description: {
        en: 'A dog face with long floppy ears, in a few easy folds. Draw its face.',
        he: 'פרצוף כלב עם אוזניים ארוכות ושמוטות, בכמה קיפולים קלים. ציירו לו פנים.',
    },
    coverAlt: {
        en: 'A folded paper dog face with two long colored ears, two eyes and a nose.',
        he: 'פרצוף כלב מנייר מקופל, עם שתי אוזניים צבעוניות ארוכות, שתי עיניים ואף.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'dots',
    paperColor: '#C9A27E',
    flapColor: '#A97E58',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 260,
        origin: [200, 34],
        shapes: [
            { kind: 'poly', points: [[0.62, -0.38], [0.2, -0.8], [-0.2, -0.8], [-0.62, -0.38], [-0.147, -0.09], [0.147, -0.09]], face: 'back' },
            { kind: 'poly', points: [[-0.046, -0.09], [-0.395, -0.775], [-0.494, -0.767], [-0.62, -0.38], [-0.147, -0.09]], face: 'backShade' },
            { kind: 'poly', points: [[0.62, -0.38], [0.494, -0.767], [0.395, -0.775], [0.046, -0.09], [0.147, -0.09]], face: 'backShade' },
            { kind: 'eye', at: [-0.15, -0.3] },
            { kind: 'eye', at: [0.15, -0.3] },
            { kind: 'nose', at: [0, -0.5] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the top corner behind, down to the bottom corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה העליונה לאחור, אל הפינה התחתונה.',
            },
            tip: {
                en: 'a triangle, point down',
                he: 'משולש, הקצה למטה',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'mountain', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrowBehind', from: [0.066, 0.88], to: [0.066, -0.88], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down, so they hang beside the head. The folds start at the middle of the top edge.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, כך שיהיו תלויות לצד הראש. הקיפולים מתחילים באמצע הקצה העליון.',
            },
            tip: {
                en: 'these are the ears',
                he: 'אלה האוזניים',
            },
            diagram: {
                scale: 174,
                origin: [200, 65],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [0.043, 0.026], to: [-0.663, -0.406] },
                    { kind: 'arrow', from: [-0.917, -0.023], to: [-0.437, -0.807], bend: 0.3 },
                    { kind: 'valley', from: [-0.043, 0.026], to: [0.663, -0.406] },
                    { kind: 'arrow', from: [0.917, -0.023], to: [0.437, -0.807], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the small point at the top behind.',
                he: 'קפלו את החוד הקטן למעלה לאחור.',
            },
            tip: {
                en: 'a flat head',
                he: 'ראש שטוח',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    { kind: 'poly', points: [[0.62, -0.38], [0, -1], [-0.62, -0.38], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0, 0], [-0.454, -0.891], [-0.62, -0.38]], face: 'backShade' },
                    { kind: 'poly', points: [[0.62, -0.38], [0.454, -0.891], [0, 0]], face: 'backShade' },
                    { kind: 'mountain', from: [-0.197, -0.09], to: [0.197, -0.09] },
                    { kind: 'arrowBehind', from: [0.016, -0.011], to: [0.016, -0.169], bend: -0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom point behind. The ears stay in front.',
                he: 'קפלו את החוד התחתון לאחור. האוזניים נשארות מלפנים.',
            },
            tip: {
                en: 'this is the chin',
                he: 'זה הסנטר',
            },
            diagram: {
                scale: 248,
                origin: [200, 15],
                shapes: [
                    { kind: 'poly', points: [[0.62, -0.38], [0, -1], [-0.62, -0.38], [-0.147, -0.09], [0.147, -0.09]], face: 'back' },
                    { kind: 'poly', points: [[-0.046, -0.09], [-0.454, -0.891], [-0.62, -0.38], [-0.147, -0.09]], face: 'backShade' },
                    { kind: 'poly', points: [[0.62, -0.38], [0.454, -0.891], [0.046, -0.09], [0.147, -0.09]], face: 'backShade' },
                    { kind: 'mountain', from: [-0.25, -0.8], to: [0.25, -0.8] },
                    { kind: 'arrowBehind', from: [0.016, -0.976], to: [0.016, -0.624], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the tip of each ear behind.',
                he: 'קפלו את הקצה של כל אוזן לאחור.',
            },
            tip: {
                en: 'round ears',
                he: 'אוזניים עגולות',
            },
            diagram: {
                scale: 248,
                origin: [200, 28],
                shapes: [
                    { kind: 'poly', points: [[0.62, -0.38], [0.2, -0.8], [-0.2, -0.8], [-0.62, -0.38], [-0.147, -0.09], [0.147, -0.09]], face: 'back' },
                    { kind: 'poly', points: [[-0.046, -0.09], [-0.454, -0.891], [-0.62, -0.38], [-0.147, -0.09]], face: 'backShade' },
                    { kind: 'poly', points: [[0.62, -0.38], [0.454, -0.891], [0.046, -0.09], [0.147, -0.09]], face: 'backShade' },
                    { kind: 'mountain', from: [-0.345, -0.779], to: [-0.544, -0.763] },
                    { kind: 'arrowBehind', from: [-0.453, -0.877], to: [-0.436, -0.665], bend: -0.5 },
                    { kind: 'mountain', from: [0.345, -0.779], to: [0.544, -0.763] },
                    { kind: 'arrowBehind', from: [0.453, -0.877], to: [0.436, -0.665], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw two eyes and a nose.',
                he: 'ציירו שתי עיניים ואף.',
            },
            tip: {
                en: 'and a pink tongue!',
                he: 'ולשון ורודה!',
            },
            diagram: {
                scale: 260,
                origin: [200, 34],
                shapes: [
                    { kind: 'poly', points: [[0.62, -0.38], [0.2, -0.8], [-0.2, -0.8], [-0.62, -0.38], [-0.147, -0.09], [0.147, -0.09]], face: 'back' },
                    { kind: 'poly', points: [[-0.046, -0.09], [-0.395, -0.775], [-0.494, -0.767], [-0.62, -0.38], [-0.147, -0.09]], face: 'backShade' },
                    { kind: 'poly', points: [[0.62, -0.38], [0.494, -0.767], [0.395, -0.775], [0.046, -0.09], [0.147, -0.09]], face: 'backShade' },
                    { kind: 'eye', at: [-0.15, -0.3] },
                    { kind: 'eye', at: [0.15, -0.3] },
                    { kind: 'nose', at: [0, -0.5] },
                ],
            },
        },
    ],
};
