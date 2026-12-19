// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pinwheel: Guide = {
    id: 'pinwheel',
    name: {
        en: 'Pinwheel',
        he: 'שבשבת',
    },
    description: {
        en: 'Four sails from one sheet. Pin it to a stick and blow.',
        he: 'ארבעה מפרשים מדף אחד. חברו למקל בסיכה ונשפו.',
    },
    coverAlt: {
        en: 'A folded paper pinwheel with four pointed sails.',
        he: 'שבשבת מנייר מקופל עם ארבעה מפרשים מחודדים.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'dots',
    paperColor: '#E0607E',
    flapColor: '#C94C6A',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 175,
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
                    [0, 0],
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
                    [0, 0],
                ],
                face: 'front',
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
                kind: 'poly',
                points: [
                    [-0.354, -0.354],
                    [0, 0],
                    [0, -0.707],
                ],
                face: 'flap',
            },
            { kind: 'dot', at: [0, 0] },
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
                en: 'Fold the top right point up, and the bottom left point down.',
                he: 'קפלו את הקצה הימני העליון כלפי מעלה, ואת הקצה השמאלי התחתון כלפי מטה.',
            },
            tip: {
                en: 'top flaps only',
                he: 'רק הדשים העליונים',
            },
            diagram: {
                scale: 192,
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
                    {
                        kind: 'valley',
                        from: [-0.389, -0.389],
                        to: [0.035, 0.035],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.643, -0.021],
                        to: [-0.021, -0.643],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pin the center to a stick, not too tight, and blow.',
                he: 'חברו את המרכז למקל בסיכה, לא חזק מדי, ונשפו.',
            },
            tip: {
                en: 'ask an adult for the pin',
                he: 'בקשו עזרה ממבוגר',
            },
            diagram: {
                scale: 175,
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
                            [0, 0],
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
                            [0, 0],
                        ],
                        face: 'front',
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
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, 0],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'dot', at: [0, 0] },
                ],
            },
        },
    ],
};
