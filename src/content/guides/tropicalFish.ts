// Made by scripts/guides/build.mjs from models/tropical-fish.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { waterbombBase } from '../basics/waterbombBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const tropicalFish: Guide = {
    id: 'tropical-fish',
    name: {
        en: 'Tropical Fish',
        he: 'דג טרופי',
    },
    description: {
        en: 'A flat fish with a crossed tail, made from the waterbomb base.',
        he: 'דג שטוח עם זנב מוצלב, מבסיס פצצת המים.',
    },
    coverAlt: {
        en: 'A triangular paper fish with a forked tail.',
        he: 'דג נייר משולש עם זנב מפוצל.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#7FB3D5',
    flapColor: '#E39B7B',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 175,
        origin: [285, 150],
        shapes: [
            { kind: 'poly', points: [[-0.707, -0.2], [-0.973, 0.232], [0, 0]], face: 'front' },
            { kind: 'poly', points: [[-0.973, -0.232], [-0.707, 0.2], [0, 0]], face: 'front' },
            { kind: 'poly', points: [[-0.707, -0.707], [-0.707, 0.707], [0, 0]], face: 'front' },
            { kind: 'eye', at: [-0.16, 0] },
        ],
    },
    steps: [
        ...stepsOfBase(waterbombBase),
        {
            instruction: {
                en: 'Turn the base a quarter turn, so the closed point is on the left.',
                he: 'סובבו את הבסיס רבע סיבוב, כך שהקצה הסגור יהיה משמאל.',
            },
            tip: {
                en: 'the open side faces right',
                he: 'הצד הפתוח פונה ימינה',
            },
            diagram: {
                scale: 246,
                origin: [200, 94],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.707], [-0.707, -0.707], [0, 0]], face: 'front' },
                    { kind: 'arrow', from: [0.55, -0.35], to: [-0.2, 0.25], bend: -0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the upper flap of the front layer down, along a line from the point to a little above the middle of the right edge.',
                he: 'קפלו את הדש העליון של השכבה הקדמית כלפי מטה, לאורך קו מהקצה אל מעט מעל אמצע הצלע הימנית.',
            },
            tip: {
                en: 'its corner sticks out',
                he: 'הפינה שלו בולטת החוצה',
            },
            diagram: {
                scale: 175,
                origin: [126, 150],
                shapes: [
                    { kind: 'poly', points: [[0.707, 0.707], [0.707, -0.707], [0, 0]], face: 'front' },
                    { kind: 'valley', from: [-0.048, -0.014], to: [0.755, 0.214] },
                    { kind: 'arrow', from: [0.665, 0.634], to: [0.898, -0.192], bend: -0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the lower flap of the front layer up in the same way, over the first one.',
                he: 'קפלו באותו אופן את הדש התחתון של השכבה הקדמית כלפי מעלה, מעל הראשון.',
            },
            tip: {
                en: 'a crossed tail',
                he: 'זנב מוצלב',
            },
            diagram: {
                scale: 175,
                origin: [119, 150],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.707], [0.707, 0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, 0.707], [0.707, 0], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.707, 0.2], [0.707, -0.707], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.707, 0.2], [0.973, -0.232], [0, 0]], face: 'flap' },
                    { kind: 'valley', from: [-0.048, 0.014], to: [0.755, -0.214] },
                    { kind: 'arrow', from: [0.665, -0.634], to: [0.898, 0.192], bend: 0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'here is the fish',
                he: 'הנה הדג',
            },
            diagram: {
                scale: 158,
                origin: [123, 162],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.707], [0.707, 0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, 0.707], [0.707, 0], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.707, -0.707], [0, 0], [0.707, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.707, 0.2], [0.707, -0.2], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.707, 0.2], [0.973, -0.232], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[0.973, 0.232], [0.707, -0.2], [0, 0]], face: 'flap' },
                    { kind: 'turnOver', at: [0.2, 0.86] },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw an eye near the point. Your fish is ready to swim.',
                he: 'ציירו עין ליד הקצה. הדג מוכן לשחות.',
            },
            tip: {
                en: 'add some stripes!',
                he: 'אפשר להוסיף פסים!',
            },
            diagram: {
                scale: 175,
                origin: [285, 150],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.2], [-0.973, 0.232], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.973, -0.232], [-0.707, 0.2], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.707], [-0.707, 0.707], [0, 0]], face: 'front' },
                    { kind: 'eye', at: [-0.16, 0] },
                ],
            },
        },
    ],
};
