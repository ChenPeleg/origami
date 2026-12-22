// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { windmillBase } from '../basics/windmillBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const sailboat: Guide = {
    id: 'sailboat',
    name: {
        en: 'Sailboat',
        he: 'סירת מפרש',
    },
    description: {
        en: 'A little boat with one tall sail.',
        he: 'סירה קטנה עם מפרש אחד גבוה.',
    },
    coverAlt: {
        en: 'A folded paper boat with a pointed sail.',
        he: 'סירת נייר מקופלת עם מפרש מחודד.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'bands',
    paperColor: '#E3B08A',
    flapColor: '#D39A70',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 233,
        origin: [200, 191],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0.354, -0.354],
                    [-0.354, 0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [-0.354, 0.354],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0.354, -0.354],
                    [0.707, 0],
                    [-0.707, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0.354],
                    [0, 0],
                    [0, 0.707],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        ...stepsOfBase(windmillBase),
        {
            instruction: {
                en: 'Fold the top left point up, so it stands straight up in the middle.',
                he: 'קפלו את הקצה השמאלי העליון כלפי מעלה, כך שיעמוד ישר באמצע.',
            },
            tip: {
                en: 'this is the sail',
                he: 'זה המפרש',
            },
            diagram: {
                scale: 246,
                origin: [200, 186],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.035, -0.035],
                        to: [-0.389, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.643, 0.021],
                        to: [-0.021, 0.643],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top right point up in the same way.',
                he: 'קפלו באותו אופן את הקצה הימני העליון כלפי מעלה.',
            },
            tip: {
                en: 'two points together',
                he: 'שני קצוות זה ליד זה',
            },
            diagram: {
                scale: 233,
                origin: [200, 191],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, -0.035],
                        to: [0.389, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.643, 0.021],
                        to: [0.021, 0.643],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Hold the lower boat and the left point. Fold everything else on the upper right behind, along the slanted line.',
                he: 'החזיקו את הסירה התחתונה ואת הקצה השמאלי. קפלו את כל השאר, מימין למעלה, לאחור לאורך הקו האלכסוני.',
            },
            tip: {
                en: 'the boat stays in front',
                he: 'הסירה נשארת מלפנים',
            },
            diagram: {
                scale: 226,
                origin: [200, 186],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.389, 0.389],
                        to: [0.389, -0.389],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.3, 0.42],
                        to: [-0.5, -0.32],
                        bend: 0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the bottom a little so the boat can stand.',
                he: 'פתחו מעט את התחתית כדי שהסירה תעמוד.',
            },
            tip: {
                en: 'set sail!',
                he: 'יוצאים להפלגה!',
            },
            diagram: {
                scale: 233,
                origin: [200, 191],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [-0.354, 0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0],
                            [0, 0.707],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
