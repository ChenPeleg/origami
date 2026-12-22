// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { birdBase } from '../basics/birdBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const snail: Guide = {
    id: 'snail',
    name: {
        en: 'Snail',
        he: 'חילזון',
    },
    description: {
        en: 'A snail with a big shell. Draw any spiral you like on it.',
        he: 'חילזון עם קונכייה גדולה. ציירו עליה איזו ספירלה שתרצו.',
    },
    coverAlt: {
        en: 'A folded paper snail with a raised head, a big shell and a thin tail.',
        he: 'חילזון מנייר מקופל עם ראש מורם, קונכייה גדולה וזנב דק.',
    },
    level: 2,
    sheets: 1,
    minutes: 13,
    tape: 'stripes',
    paperColor: '#C9B27C',
    flapColor: '#B59B60',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 260,
        origin: [169, 87],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [0.636, -0.215],
                    [0.202, -0.513],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [-0.4, 0.162],
                    [-0.236, -0.431],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.35],
                    [0.202, -0.513],
                    [0.293, -0.293],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.35],
                    [-0.236, -0.431],
                    [-0.293, -0.293],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.293, -0.293],
                    [0.293, -0.293],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.293, -0.293],
                    [-0.146, -0.646],
                    [0.146, -0.646],
                    [0.293, -0.293],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        ...stepsOfBase(birdBase),
        {
            instruction: {
                en: 'There are two points at the bottom. Push the right one up and out between its layers. This is the head.',
                he: 'למטה יש שני קצוות. דחפו את הימני החוצה ולמעלה, בין השכבות שלו. זה הראש.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 158,
                origin: [192, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.047, -0.334],
                        to: [0.283, -0.447],
                    },
                    {
                        kind: 'arrow',
                        from: [0.047, -0.927],
                        to: [0.392, 0.076],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the left point out to the side in the same way, but lower. This is the tail.',
                he: 'דחפו באותו אופן את הקצה השמאלי הצידה, אבל נמוך יותר. זה הזנב.',
            },
            tip: {
                en: 'almost level',
                he: 'כמעט ישר',
            },
            diagram: {
                scale: 158,
                origin: [214, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.4, 0.162],
                            [0.236, -0.431],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.236, -0.431],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.039, -0.319],
                        to: [-0.24, -0.545],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.045, -0.932],
                        to: [-0.578, -0.273],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front wing down.',
                he: 'קפלו את הכנף הקדמית כלפי מטה.',
            },
            tip: {
                en: 'this will be the shell',
                he: 'זו תהיה הקונכייה',
            },
            diagram: {
                scale: 158,
                origin: [219, 110],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.636, -0.215],
                            [-0.202, -0.513],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.4, 0.162],
                            [0.236, -0.431],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.236, -0.431],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.202, -0.513],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [-0.293, -0.293],
                            [-0.202, -0.513],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.343, -0.293],
                        to: [0.343, -0.293],
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.329],
                        to: [0, -0.915],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the tip of the wing up behind it, so the bottom of the shell is flat.',
                he: 'קפלו את קצה הכנף כלפי מעלה מאחוריה, כך שתחתית הקונכייה תהיה ישרה.',
            },
            tip: {
                en: 'the tip hides inside',
                he: 'הקצה מתחבא בפנים',
            },
            diagram: {
                scale: 158,
                origin: [219, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.636, -0.215],
                            [-0.202, -0.513],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.4, 0.162],
                            [0.236, -0.431],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.236, -0.431],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.202, -0.513],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, -1],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.196, -0.646],
                        to: [0.196, -0.646],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.03, -0.93],
                        to: [0.03, -0.4],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'now the other side',
                he: 'עכשיו הצד השני',
            },
            diagram: {
                scale: 158,
                origin: [219, 143],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.636, -0.215],
                            [-0.202, -0.513],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.4, 0.162],
                            [0.236, -0.431],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.236, -0.431],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.202, -0.513],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0.146, -0.646],
                            [-0.146, -0.646],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.56] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the wing on this side down too.',
                he: 'קפלו כלפי מטה גם את הכנף בצד הזה.',
            },
            tip: {
                en: 'same as before',
                he: 'כמו קודם',
            },
            diagram: {
                scale: 158,
                origin: [181, 110],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [-0.146, -0.646],
                            [0.146, -0.646],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.646],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.146, -0.646],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.646],
                            [0, -0.293],
                            [-0.293, -0.293],
                            [-0.146, -0.646],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.146, -0.646],
                            [0, -0.293],
                            [0.146, -0.646],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.636, -0.215],
                            [0.202, -0.513],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.4, 0.162],
                            [-0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.202, -0.513],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.236, -0.431],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.202, -0.513],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [-0.293, -0.293],
                            [-0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [0, 0.414],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.343, -0.293],
                        to: [0.343, -0.293],
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.329],
                        to: [0, -0.915],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold its tip up behind it, just like the other side.',
                he: 'קפלו את הקצה שלה כלפי מעלה מאחוריה, בדיוק כמו בצד השני.',
            },
            tip: {
                en: 'both sides match',
                he: 'שני הצדדים זהים',
            },
            diagram: {
                scale: 158,
                origin: [181, 84],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.636, -0.215],
                            [0.202, -0.513],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.4, 0.162],
                            [-0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.202, -0.513],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.236, -0.431],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [0, -1],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.196, -0.646],
                        to: [0.196, -0.646],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.03, -0.93],
                        to: [0.03, -0.4],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw a spiral on each side of the shell, and two eyes on the head.',
                he: 'ציירו ספירלה על כל צד של הקונכייה, ושתי עיניים על הראש.',
            },
            tip: {
                en: 'no need to hurry',
                he: 'אין לאן למהר',
            },
            diagram: {
                scale: 260,
                origin: [169, 87],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.636, -0.215],
                            [0.202, -0.513],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.4, 0.162],
                            [-0.236, -0.431],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.202, -0.513],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.236, -0.431],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [-0.146, -0.646],
                            [0.146, -0.646],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
