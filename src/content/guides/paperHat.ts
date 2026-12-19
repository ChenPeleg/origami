// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const paperHat: Guide = {
    id: 'paper-hat',
    name: {
        en: 'Paper Hat',
        he: 'כובע נייר',
    },
    description: {
        en: 'The classic newspaper hat. A big sheet fits a real head.',
        he: 'כובע העיתון הקלאסי. דף גדול מתאים לראש אמיתי.',
    },
    coverAlt: {
        en: 'A folded paper hat: a triangle above a wide white brim.',
        he: 'כובע נייר מקופל: משולש מעל שוליים לבנים ורחבים.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'stripes',
    paperColor: '#D99A8D',
    flapColor: '#C58275',
    requirementKeys: ['ציוד_דף_מלבני', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 65],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.65, -0.65],
                    [-0.65, -0.65],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.65],
                    [-0.65, -0.65],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.65, -0.65],
                    [0, -0.65],
                    [0, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.65, -0.65],
                    [0.65, -0.4],
                    [-0.65, -0.4],
                    [-0.65, -0.65],
                ],
                face: 'backShade',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the sheet upright, colored side down. Fold the top edge down to the bottom edge.',
                he: 'הניחו את הדף לאורך, הצד הצבעוני למטה. קפלו את הקצה העליון אל הקצה התחתון.',
            },
            tip: {
                en: 'edge to edge',
                he: 'קצה לקצה',
            },
            diagram: {
                scale: 137,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.9],
                            [0.65, -0.9],
                            [0.65, 0.9],
                            [-0.65, 0.9],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.7, 0], to: [0.7, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.819],
                        to: [0, -0.819],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold it in half from side to side, then open it again.',
                he: 'קפלו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'this marks the middle',
                he: 'כך מסמנים את האמצע',
            },
            diagram: {
                scale: 248,
                origin: [200, 38],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, 0],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 0.05], to: [0, -0.95] },
                    {
                        kind: 'arrow',
                        from: [-0.52, -0.5],
                        to: [0.52, -0.5],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down to the middle line.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, אל קו האמצע.',
            },
            tip: {
                en: 'like a roof',
                he: 'כמו גג',
            },
            diagram: {
                scale: 248,
                origin: [200, 43],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, 0],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'crease', from: [0, -0.04], to: [0, -0.86] },
                    {
                        kind: 'valley',
                        from: [0.035, 0.035],
                        to: [-0.685, -0.685],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.611, -0.039],
                        to: [-0.039, -0.611],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.035],
                        to: [0.685, -0.685],
                    },
                    {
                        kind: 'arrow',
                        from: [0.611, -0.039],
                        to: [0.039, -0.611],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front strip up over the two corners.',
                he: 'קפלו את הפס הקדמי כלפי מעלה, מעל שתי הפינות.',
            },
            tip: {
                en: 'front layer only',
                he: 'רק השכבה הקדמית',
            },
            diagram: {
                scale: 248,
                origin: [200, 38],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, -0.65],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.65],
                            [-0.65, -0.65],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0, -0.65],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.7, -0.65], to: [0.7, -0.65] },
                    {
                        kind: 'arrow',
                        from: [0.082, -0.877],
                        to: [0.082, -0.423],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the other strip up behind.',
                he: 'קפלו את הפס השני כלפי מעלה, לאחור.',
            },
            tip: {
                en: 'this one goes behind',
                he: 'הפעם לאחור',
            },
            diagram: {
                scale: 248,
                origin: [200, 38],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.9],
                            [0.65, -0.9],
                            [0.65, -0.65],
                            [0, 0],
                            [-0.65, -0.65],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [-0.65, -0.65],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.65],
                            [-0.65, -0.65],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0, -0.65],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0.65, -0.4],
                            [-0.65, -0.4],
                            [-0.65, -0.65],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'mountain', from: [-0.7, -0.65], to: [0.7, -0.65] },
                    {
                        kind: 'arrowBehind',
                        from: [0.082, -0.878],
                        to: [0.082, -0.422],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the hat from below and put it on.',
                he: 'פתחו את הכובע מלמטה וחבשו אותו.',
            },
            tip: {
                en: 'ahoy!',
                he: 'אהוי!',
            },
            diagram: {
                scale: 260,
                origin: [200, 65],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [-0.65, -0.65],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.65],
                            [-0.65, -0.65],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0, -0.65],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0.65, -0.4],
                            [-0.65, -0.4],
                            [-0.65, -0.65],
                        ],
                        face: 'backShade',
                    },
                ],
            },
        },
    ],
};
