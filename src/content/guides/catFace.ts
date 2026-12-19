// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const catFace: Guide = {
    id: 'cat-face',
    name: {
        en: 'Cat Face',
        he: 'פרצוף חתול',
    },
    description: {
        en: 'Two pointy ears in three folds. Draw any face you like.',
        he: 'שתי אוזניים מחודדות בשלושה קיפולים. ציירו כל פרצוף שתרצו.',
    },
    coverAlt: {
        en: 'A folded paper cat face with two pointed ears, two eyes and a nose.',
        he: 'פרצוף חתול מנייר מקופל, עם שתי אוזניים מחודדות, שתי עיניים ואף.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'dots',
    paperColor: '#E2B77C',
    flapColor: '#D09F64',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 260,
        origin: [200, 247],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.328, 0.746],
                    [-0.645, 0.355],
                    [-0.25, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.645, 0.355],
                    [0.328, 0.746],
                    [0.25, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.5, 0.5],
                    [-0.645, 0.355],
                    [-0.25, 0],
                    [0.25, 0],
                    [0.645, 0.355],
                    [0.5, 0.5],
                ],
                face: 'front',
            },
            { kind: 'eye', at: [-0.2, 0.3] },
            { kind: 'eye', at: [0.2, 0.3] },
            { kind: 'nose', at: [0, 0.14] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the bottom corner up to the top corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה התחתונה אל הפינה העליונה.',
            },
            tip: {
                en: 'make a triangle',
                he: 'יוצרים משולש',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0, -1],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    {
                        kind: 'arrow',
                        from: [0, -0.88],
                        to: [0, 0.88],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner down to the middle of the bottom edge.',
                he: 'קפלו את הפינה העליונה כלפי מטה, אל אמצע הצלע התחתונה.',
            },
            tip: {
                en: 'both layers together',
                he: 'שתי השכבות יחד',
            },
            diagram: {
                scale: 174,
                origin: [200, 237],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [1, 0],
                            [0, 1],
                            [-1, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.55, 0.5], to: [0.55, 0.5] },
                    {
                        kind: 'arrow',
                        from: [0, 0.94],
                        to: [0, 0.06],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both side corners up so they stick out above the head.',
                he: 'קפלו את שתי הפינות הצדדיות כלפי מעלה, כך שיבלטו מעל הראש.',
            },
            tip: {
                en: 'these are the ears',
                he: 'אלה האוזניים',
            },
            diagram: {
                scale: 174,
                origin: [200, 206],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [1, 0],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-1, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.213, -0.033],
                        to: [-0.682, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.934, 0.021],
                        to: [-0.343, 0.678],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.213, -0.033],
                        to: [0.682, 0.389],
                    },
                    {
                        kind: 'arrow',
                        from: [0.934, 0.021],
                        to: [0.343, 0.678],
                        bend: -0.3,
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
                en: 'here is the face',
                he: 'הנה הפנים',
            },
            diagram: {
                scale: 260,
                origin: [200, 261],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.645, 0.355],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.645, 0.355],
                            [-0.25, 0],
                            [0.25, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.25, 0],
                            [-0.328, 0.746],
                            [-0.645, 0.355],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.645, 0.355],
                            [0.328, 0.746],
                            [0.25, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.85] },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw two eyes and a nose.',
                he: 'ציירו שתי עיניים ואף.',
            },
            tip: {
                en: 'add whiskers!',
                he: 'אפשר להוסיף שפם!',
            },
            diagram: {
                scale: 260,
                origin: [200, 247],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.328, 0.746],
                            [-0.645, 0.355],
                            [-0.25, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.645, 0.355],
                            [0.328, 0.746],
                            [0.25, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, 0.5],
                            [-0.645, 0.355],
                            [-0.25, 0],
                            [0.25, 0],
                            [0.645, 0.355],
                            [0.5, 0.5],
                        ],
                        face: 'front',
                    },
                    { kind: 'eye', at: [-0.2, 0.3] },
                    { kind: 'eye', at: [0.2, 0.3] },
                    { kind: 'nose', at: [0, 0.14] },
                ],
            },
        },
    ],
};
