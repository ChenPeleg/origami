// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const doubleBoat: Guide = {
    id: 'double-boat',
    name: {
        en: 'Double Boat',
        he: 'סירה כפולה',
    },
    description: {
        en: 'Two hulls side by side. It really floats.',
        he: 'שתי סירות צמודות. היא באמת צפה.',
    },
    coverAlt: {
        en: 'A folded paper boat with a wide top and two hulls, seen from the side.',
        he: 'סירת נייר מקופלת, רחבה למעלה, עם שני גופים, במבט מהצד.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'stripes',
    paperColor: '#3D8F8A',
    flapColor: '#2F7A75',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 246,
        origin: [200, 107],
        shapes: [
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
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Make the windmill base.',
                he: 'הכינו בסיס שבשבת.',
            },
            tip: {
                en: 'points left and right',
                he: 'הקצוות לצדדים',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 246,
                origin: [200, 150],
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
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top half behind.',
                he: 'קפלו את החצי העליון לאחור.',
            },
            tip: {
                en: 'a mountain fold',
                he: 'זה קיפול הר',
            },
            diagram: {
                scale: 229,
                origin: [200, 150],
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
                    { kind: 'mountain', from: [-0.757, 0], to: [0.757, 0] },
                    {
                        kind: 'arrowBehind',
                        from: [0.082, 0.322],
                        to: [0.082, -0.322],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two hulls a little from above. Your boat is ready to float!',
                he: 'פתחו מעט את שני הגופים מלמעלה. הסירה מוכנה לשיט!',
            },
            tip: {
                en: 'try it in the bath',
                he: 'נסו באמבטיה',
            },
            diagram: {
                scale: 246,
                origin: [200, 107],
                shapes: [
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
                ],
            },
        },
    ],
};
