// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { squareBase } from './squareBase';
import { stepsOfBase } from './stepsOfBase';

export const petalFold: Guide = {
    id: 'petal-fold',
    kind: 'fold',
    name: {
        en: 'Petal Fold',
        he: 'קיפול עלה כותרת',
    },
    description: {
        en: 'Lift one corner and let the sides come in, to make a long point. It turns the square base into the bird base.',
        he: 'מרימים פינה אחת והצדדים נכנסים פנימה, וכך נוצר קצה ארוך. זה הקיפול שהופך את בסיס הריבוע לבסיס ציפור.',
    },
    coverAlt: {
        en: 'A folded paper diamond with a long petal lifted to the top.',
        he: 'מעוין מנייר מקופל עם עלה ארוך שהורם למעלה.',
    },
    level: 2,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#CFAB80',
    flapColor: '#C8985E',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 175,
        origin: [200, 99],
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
        ],
    },
    steps: [
        ...stepsOfBase(squareBase),
        {
            instruction: {
                en: 'The open corners point at you. Fold both lower edges of the front layer to the middle line, then open them. Do the same behind.',
                he: 'הפינות הפתוחות פונות אליכם. קפלו את שתי הצלעות התחתונות של השכבה הקדמית אל קו האמצע ופתחו. חזרו על כך מאחור.',
            },
            tip: {
                en: 'only guide lines',
                he: 'רק קווי עזר',
            },
            diagram: {
                scale: 246,
                origin: [200, 27],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, -0.5],
                            [0, -1],
                            [0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    { kind: 'crease', from: [0, -0.96], to: [0, -0.04] },
                    { kind: 'valley', from: [0, -1], to: [0.293, -0.293] },
                    { kind: 'valley', from: [0, -1], to: [-0.293, -0.293] },
                    {
                        kind: 'arrow',
                        from: [0.45, -0.5],
                        to: [0.04, -0.36],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.45, -0.5],
                        to: [-0.04, -0.36],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the bottom corner of the front layer all the way up. The sides come in along your creases.',
                he: 'הרימו את הפינה התחתונה של השכבה הקדמית עד למעלה. הצדדים נכנסים פנימה לאורך הקווים.',
            },
            tip: {
                en: 'a petal fold',
                he: 'קיפול עלה כותרת',
            },
            diagram: {
                scale: 190,
                origin: [200, 84],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, -0.5],
                            [0, -1],
                            [0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.293, -0.293],
                        to: [0.293, -0.293],
                    },
                    { kind: 'mountain', from: [0, -1], to: [0.293, -0.293] },
                    { kind: 'mountain', from: [0, -1], to: [-0.293, -0.293] },
                    {
                        kind: 'arrow',
                        from: [0, -0.88],
                        to: [0, 0.3],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Bring both sides in until they meet in the middle, and press flat. Do the same behind.',
                he: 'באמצע הקיפול זה נראה כך. הביאו את שני הצדדים פנימה עד שייפגשו באמצע, והשטיחו. חזרו על כך מאחור.',
            },
            tip: {
                en: 'open like a boat',
                he: 'פתוח כמו סירה',
            },
            diagram: {
                scale: 189,
                origin: [200, 84],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.293],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.293],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0.18, -0.367],
                            [0, -1],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [-0.18, -0.367],
                            [0, -1],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [-0.293, -0.293],
                            [0, 0.307],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0.18, -0.367],
                            [0, 0.307],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, -0.293],
                            [-0.18, -0.367],
                            [0, 0.307],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.3, -0.13],
                        to: [0.03, -0.2],
                        bend: -0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.3, -0.13],
                        to: [-0.03, -0.2],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'You made two petal folds, one in front and one behind.',
                he: 'יצרתם שני קיפולי עלה כותרת, אחד מלפנים ואחד מאחור.',
            },
            tip: {
                en: 'like opening a flower',
                he: 'כמו פרח שנפתח',
            },
            diagram: {
                scale: 175,
                origin: [200, 99],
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
                ],
            },
        },
    ],
};
