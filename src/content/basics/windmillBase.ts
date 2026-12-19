// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const windmillBase: Guide = {
    id: 'windmill-base',
    kind: 'base',
    name: {
        en: 'Windmill Base',
        he: 'בסיס שבשבת',
    },
    description: {
        en: 'Four loose points that become sails, hulls and more.',
        he: 'ארבעה קצוות חופשיים שהופכים למפרשים, לסירות ועוד.',
    },
    coverAlt: {
        en: 'A square of paper folded into a wide six-sided shape with four points.',
        he: 'ריבוע נייר מקופל לצורה רחבה בעלת שש צלעות עם ארבעה קצוות.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'stripes',
    paperColor: '#87AEBF',
    flapColor: '#699DB4',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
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
                    { kind: 'crease', from: [0, -0.667], to: [0, 0.667] },
                    { kind: 'crease', from: [0.667, 0], to: [-0.667, 0] },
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
                    { kind: 'crease', from: [-0.314, 0], to: [0.314, 0] },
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
                en: 'Two loose corners are hidden inside the upper half, at the middle. Pull them out to the sides and press flat.',
                he: 'בתוך החצי העליון, ליד האמצע, מוסתרות שתי פינות חופשיות. משכו אותן החוצה לצדדים והשטיחו.',
            },
            tip: {
                en: 'a little boat',
                he: 'סירה קטנה',
            },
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
                ],
            },
        },
        {
            instruction: {
                en: 'Do the same with the lower half: pull out the two hidden corners and press flat.',
                he: 'עשו אותו דבר בחצי התחתון: משכו החוצה את שתי הפינות המוסתרות והשטיחו.',
            },
            tip: {
                en: 'two little boats',
                he: 'שתי סירות קטנות',
            },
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
                            [0, -0.354],
                            [0, 0],
                            [0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, 0],
                            [-0.354, 0.354],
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
                            [-0.354, 0],
                            [0.354, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'front',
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
                en: 'The windmill base is ready.',
                he: 'בסיס השבשבת מוכן.',
            },
            tip: {
                en: 'four points, two on each side',
                he: 'ארבעה קצוות, שניים בכל צד',
            },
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
    ],
};
