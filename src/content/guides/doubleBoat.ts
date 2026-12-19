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
                en: 'Place the paper colored side down. Fold it in half both ways, and open it each time.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו אותו לחצי בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'this marks the center',
                he: 'כך מסמנים את המרכז',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 163,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0.707],
                            [-0.707, 0.707],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [0, -0.757], to: [0, 0.757] },
                    {
                        kind: 'arrow',
                        from: [-0.58, -0.2],
                        to: [0.58, -0.2],
                        bend: -0.25,
                    },
                    { kind: 'valley', from: [-0.757, 0], to: [0.757, 0] },
                    {
                        kind: 'arrow',
                        from: [0.25, -0.58],
                        to: [0.25, 0.58],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right edges to the middle line.',
                he: 'קפלו את הקצה השמאלי ואת הקצה הימני אל קו האמצע.',
            },
            tip: {
                en: 'like two doors',
                he: 'כמו שתי דלתות',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 163,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [0.707, -0.707],
                            [0.707, 0.707],
                            [-0.707, 0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.354, -0.757],
                        to: [-0.354, 0.757],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.675, 0],
                        to: [-0.032, 0],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.354, -0.757],
                        to: [0.354, 0.757],
                    },
                    {
                        kind: 'arrow',
                        from: [0.675, 0],
                        to: [0.032, 0],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top and bottom edges to the middle.',
                he: 'קפלו את הקצה העליון ואת הקצה התחתון אל האמצע.',
            },
            tip: {
                en: 'all the layers',
                he: 'את כל השכבות',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 163,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.707],
                            [0.354, -0.707],
                            [0.354, 0.707],
                            [-0.354, 0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.707],
                            [-0.354, -0.707],
                            [-0.354, 0.707],
                            [0, 0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.707],
                            [0, -0.707],
                            [0, 0.707],
                            [0.354, 0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.404, 0.354],
                        to: [0.404, 0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.098, 0.675],
                        to: [-0.098, 0.032],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.404, -0.354],
                        to: [0.404, -0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0.098, -0.675],
                        to: [0.098, -0.032],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Take the loose corners hidden inside the middle. Pull them out to the sides and press flat, above and below.',
                he: 'תפסו את הפינות החופשיות שמוסתרות באמצע. משכו אותן החוצה לצדדים והשטיחו, למעלה ולמטה.',
            },
            tip: {
                en: 'two little boats',
                he: 'שתי סירות קטנות',
            },
            baseId: 'windmill-base',
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0.354],
                            [0, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0.354],
                            [0.354, 0.354],
                            [0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.354, 0],
                            [-0.354, 0],
                            [-0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0.354, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [0.04, 0.07],
                        to: [0.62, 0.07],
                        bend: -0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.04, 0.07],
                        to: [-0.62, 0.07],
                        bend: 0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [0.04, -0.07],
                        to: [0.62, -0.07],
                        bend: 0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.04, -0.07],
                        to: [-0.62, -0.07],
                        bend: -0.15,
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
