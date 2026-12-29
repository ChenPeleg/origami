// Made by scripts/guides/build.mjs from models/classic-frog.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { frogBase } from '../basics/frogBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const classicFrog: Guide = {
    id: 'classic-frog',
    name: {
        en: 'Classic Frog',
        he: 'צפרדע קלאסית',
    },
    description: {
        en: 'The old traditional frog, with four legs and bent knees. For patient folders.',
        he: 'הצפרדע המסורתית הישנה, עם ארבע רגליים וברכיים כפופות. למקפלים סבלניים.',
    },
    coverAlt: {
        en: 'A folded paper frog seen from above, with two arms and two bent back legs.',
        he: 'צפרדע מנייר מקופל במבט מלמעלה, עם שתי ידיים ושתי רגליים אחוריות כפופות.',
    },
    level: 2,
    sheets: 1,
    minutes: 30,
    tape: 'bands',
    paperColor: '#A6C36F',
    flapColor: '#8DAE52',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 52],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.271, -0.752],
                    [-0.174, -0.726],
                    [-0.188, -0.747],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.198, -0.558],
                    [-0.174, -0.726],
                    [-0.188, -0.747],
                    [-0.236, -0.608],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.198, -0.558],
                    [0, -0.53],
                    [-0.076, -0.618],
                    [-0.236, -0.608],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.134, -0.324],
                    [-0.076, -0.618],
                    [0, -0.53],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.293],
                    [0, -0.53],
                    [-0.076, -0.618],
                    [-0.117, -0.41],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.141, -0.24],
                    [-0.335, -0.223],
                    [-0.19, -0.207],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.271, -0.752],
                    [0.174, -0.726],
                    [0.188, -0.747],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.198, -0.558],
                    [0.174, -0.726],
                    [0.188, -0.747],
                    [0.236, -0.608],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.198, -0.558],
                    [0, -0.53],
                    [0.076, -0.618],
                    [0.236, -0.608],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.134, -0.324],
                    [0.076, -0.618],
                    [0, -0.53],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.293],
                    [0, -0.53],
                    [0.076, -0.618],
                    [0.117, -0.41],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.141, -0.24],
                    [0.335, -0.223],
                    [0.19, -0.207],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.141, -0.24],
                    [0, -0.505],
                    [-0.094, -0.528],
                    [-0.19, -0.207],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.141, -0.24],
                    [0, -0.505],
                    [0.094, -0.528],
                    [0.19, -0.207],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.134, -0.324],
                    [0.094, -0.528],
                    [0, -0.505],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.5],
                    [0.099, -0.5],
                    [0.134, -0.324],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.293],
                    [0, -0.505],
                    [0.094, -0.528],
                    [0.117, -0.41],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.5],
                    [0, -0.293],
                    [0.117, -0.41],
                    [0.099, -0.5],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.134, -0.324],
                    [-0.094, -0.528],
                    [0, -0.505],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.5],
                    [-0.099, -0.5],
                    [-0.134, -0.324],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.293],
                    [0, -0.505],
                    [-0.094, -0.528],
                    [-0.117, -0.41],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.5],
                    [0, -0.293],
                    [-0.117, -0.41],
                    [-0.099, -0.5],
                ],
                face: 'back',
            },
        ],
    },
    steps: [
        ...stepsOfBase(frogBase),
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way. Now both sides are smooth.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני. עכשיו שני הצדדים חלקים.',
            },
            tip: {
                en: 'the small points hide inside',
                he: 'הקצוות הקטנים מתחבאים בפנים',
            },
            diagram: {
                scale: 221,
                origin: [198, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.13, -0.68],
                        to: [-0.17, -0.68],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.24, -0.4],
                        to: [0.26, -0.4],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges of the front flaps to the middle line.',
                he: 'קפלו את שתי הצלעות התחתונות של הדשים הקדמיים אל קו האמצע.',
            },
            tip: {
                en: 'leave a tiny gap',
                he: 'להשאיר רווח קטנטן',
            },
            diagram: {
                scale: 221,
                origin: [200, 34],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, -1.049],
                        to: [0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [0.195, -0.495],
                        to: [0.013, -0.458],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.01, -1.049],
                        to: [-0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.195, -0.495],
                        to: [-0.013, -0.458],
                        bend: 0.3,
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
                scale: 221,
                origin: [200, 53],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.5],
                            [0, -0.459],
                            [0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.41],
                            [0, -0.459],
                            [0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.5],
                            [0, -0.459],
                            [-0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [-0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.41],
                            [0, -0.459],
                            [-0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line on this side too.',
                he: 'קפלו גם בצד הזה את שתי הצלעות התחתונות אל קו האמצע.',
            },
            tip: {
                en: 'two sides are narrow',
                he: 'שני צדדים צרים',
            },
            diagram: {
                scale: 221,
                origin: [200, 34],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, -1.049],
                        to: [0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [0.195, -0.495],
                        to: [0.013, -0.458],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.01, -1.049],
                        to: [-0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.195, -0.495],
                        to: [-0.013, -0.458],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn two flaps in front from right to left, and two flaps at the back the other way.',
                he: 'העבירו שני דשים מלפנים מימין לשמאל, ושני דשים מאחור לכיוון השני.',
            },
            tip: {
                en: 'two more smooth sides',
                he: 'עוד שני צדדים חלקים',
            },
            diagram: {
                scale: 221,
                origin: [198, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.5],
                            [0, -0.459],
                            [0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.41],
                            [0, -0.459],
                            [0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.5],
                            [0, -0.459],
                            [-0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [-0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.41],
                            [0, -0.459],
                            [-0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.09, -0.62],
                        to: [-0.2, -0.62],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.24, -0.4],
                        to: [0.26, -0.4],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line.',
                he: 'קפלו את שתי הצלעות התחתונות אל קו האמצע.',
            },
            tip: {
                en: 'the third side',
                he: 'הצד השלישי',
            },
            diagram: {
                scale: 221,
                origin: [200, 34],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, -1.049],
                        to: [0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [0.195, -0.495],
                        to: [0.013, -0.458],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.01, -1.049],
                        to: [-0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.195, -0.495],
                        to: [-0.013, -0.458],
                        bend: 0.3,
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
                scale: 221,
                origin: [200, 53],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.5],
                            [0, -0.459],
                            [0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.41],
                            [0, -0.459],
                            [0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.5],
                            [0, -0.459],
                            [-0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [-0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.41],
                            [0, -0.459],
                            [-0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line on the last side.',
                he: 'קפלו את שתי הצלעות התחתונות אל קו האמצע גם בצד האחרון.',
            },
            tip: {
                en: 'four thin points',
                he: 'ארבעה קצוות דקים',
            },
            diagram: {
                scale: 221,
                origin: [200, 34],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.207, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.01, -1.049],
                        to: [0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [0.195, -0.495],
                        to: [0.013, -0.458],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.01, -1.049],
                        to: [-0.144, -0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.195, -0.495],
                        to: [-0.013, -0.458],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way. The small points are in front again.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני. הקצוות הקטנים שוב מלפנים.',
            },
            tip: {
                en: 'two legs on each side',
                he: 'שתי רגליים בכל צד',
            },
            diagram: {
                scale: 221,
                origin: [198, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.5],
                            [0, -0.459],
                            [0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.41],
                            [0, -0.459],
                            [0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.324],
                            [0, -0.459],
                            [0, -1],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.5],
                            [0, -0.459],
                            [-0.134, -0.324],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.459],
                            [-0.117, -0.41],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.41],
                            [0, -0.459],
                            [-0.099, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.08, -0.66],
                        to: [-0.14, -0.66],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.2, -0.3],
                        to: [0.22, -0.3],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The two front points become the arms. Fold them up to the sides, press hard, and open them again.',
                he: 'שני הקצוות הקדמיים יהיו הידיים. קפלו אותם כלפי מעלה לצדדים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'like the letter V',
                he: 'כמו האות V',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [0.142, -0.54],
                        to: [-0.049, -0.493],
                    },
                    {
                        kind: 'arrow',
                        from: [0.006, -0.942],
                        to: [0.21, -0.122],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.142, -0.54],
                        to: [0.049, -0.493],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.006, -0.942],
                        to: [-0.21, -0.122],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open each arm a little, and push it up between its two flaps, along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו מעט כל יד, ודחפו אותה כלפי מעלה בין שני הדשים שלה, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 221,
                origin: [200, 46],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.94],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0, -0.94],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.94],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.94],
                            [0, -0.431],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.94],
                            [0, -0.431],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.94],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0, -0.94],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.94],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.94],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [0, -0.94],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.94],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.94],
                            [0, -0.431],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.94],
                            [0, -0.431],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.94],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [0, -0.94],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.94],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.09, -0.36],
                            [0.076, -0.448],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.072, -0.476],
                            [0.09, -0.36],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.076, -0.448],
                            [0.103, -0.275],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.103, -0.275],
                            [0.072, -0.476],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.103, -0.275],
                            [0, -0.431],
                            [0, -0.475],
                            [0.072, -0.476],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.448],
                            [0, -0.431],
                            [0.103, -0.275],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.09, -0.36],
                            [0.072, -0.476],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, -0.36],
                            [0, -0.431],
                            [0.076, -0.448],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.291, -0.099],
                            [0, -0.475],
                            [0.072, -0.476],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.291, -0.099],
                            [0.072, -0.476],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.072, -0.476],
                            [0.291, -0.099],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.291, -0.099],
                            [0.072, -0.476],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.291, -0.099],
                            [0.072, -0.517],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.072, -0.517],
                            [0.291, -0.099],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.291, -0.099],
                            [0.072, -0.517],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.291, -0.099],
                            [0, -0.475],
                            [0.072, -0.517],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, -0.411],
                            [0, -0.431],
                            [0.076, -0.492],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.09, -0.411],
                            [0.072, -0.517],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.492],
                            [0, -0.431],
                            [0.103, -0.334],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.103, -0.334],
                            [0, -0.431],
                            [0, -0.475],
                            [0.072, -0.517],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.103, -0.334],
                            [0.072, -0.517],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.076, -0.492],
                            [0.103, -0.334],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.072, -0.517],
                            [0.09, -0.411],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.09, -0.411],
                            [0.076, -0.492],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.09, -0.36],
                            [-0.076, -0.448],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.072, -0.476],
                            [-0.09, -0.36],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.076, -0.448],
                            [-0.103, -0.275],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.103, -0.275],
                            [-0.072, -0.476],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.103, -0.275],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.072, -0.476],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.448],
                            [0, -0.431],
                            [-0.103, -0.275],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.09, -0.36],
                            [-0.072, -0.476],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.09, -0.36],
                            [0, -0.431],
                            [-0.076, -0.448],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.291, -0.099],
                            [0, -0.475],
                            [-0.072, -0.476],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.291, -0.099],
                            [-0.072, -0.476],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.072, -0.476],
                            [-0.291, -0.099],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.291, -0.099],
                            [-0.072, -0.476],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.291, -0.099],
                            [-0.072, -0.517],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.072, -0.517],
                            [-0.291, -0.099],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.291, -0.099],
                            [-0.072, -0.517],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.291, -0.099],
                            [0, -0.475],
                            [-0.072, -0.517],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.09, -0.411],
                            [0, -0.431],
                            [-0.076, -0.492],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.09, -0.411],
                            [-0.072, -0.517],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.492],
                            [0, -0.431],
                            [-0.103, -0.334],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.103, -0.334],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.072, -0.517],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.103, -0.334],
                            [-0.072, -0.517],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.076, -0.492],
                            [-0.103, -0.334],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.072, -0.517],
                            [-0.09, -0.411],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.09, -0.411],
                            [-0.076, -0.492],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Two more points are at the bottom. Fold them out to the sides, press hard, and open them again.',
                he: 'למטה יש עוד שני קצוות. קפלו אותם החוצה לצדדים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'these are the back legs',
                he: 'אלה הרגליים האחוריות',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.068],
                            [0, -0.505],
                            [-0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.068],
                            [0, -0.505],
                            [0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.033, -0.492],
                        to: [0.109, -0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [0.005, -0.949],
                        to: [0.414, -0.593],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.033, -0.492],
                        to: [-0.109, -0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.005, -0.949],
                        to: [-0.414, -0.593],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push each leg out between its two flaps, in the same way. Press flat.',
                he: 'דחפו כל רגל החוצה בין שני הדשים שלה, באותו אופן. השטיחו.',
            },
            tip: {
                en: 'the same reverse fold',
                he: 'אותו קיפול הפוך',
            },
            diagram: {
                scale: 221,
                origin: [200, 76],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.09, -0.411],
                            [0.076, -0.492],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.058, -0.597],
                            [0.09, -0.411],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.076, -0.492],
                            [0.103, -0.334],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.103, -0.334],
                            [0.058, -0.597],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.103, -0.334],
                            [0, -0.431],
                            [0, -0.498],
                            [0.058, -0.597],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.492],
                            [0, -0.431],
                            [0.103, -0.334],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.09, -0.411],
                            [0.058, -0.597],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, -0.411],
                            [0, -0.431],
                            [0.076, -0.492],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.434, -0.668],
                            [0, -0.498],
                            [0.058, -0.597],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.434, -0.668],
                            [0.058, -0.597],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.058, -0.597],
                            [0.434, -0.668],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.434, -0.668],
                            [0.058, -0.597],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.434, -0.668],
                            [0.058, -0.564],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.058, -0.564],
                            [0.434, -0.668],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.434, -0.668],
                            [0.058, -0.564],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.434, -0.668],
                            [0, -0.498],
                            [0.058, -0.564],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, -0.36],
                            [0, -0.431],
                            [0.076, -0.448],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.09, -0.36],
                            [0.058, -0.564],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.448],
                            [0, -0.431],
                            [0.103, -0.275],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.103, -0.275],
                            [0, -0.431],
                            [0, -0.498],
                            [0.058, -0.564],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.103, -0.275],
                            [0.058, -0.564],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.076, -0.448],
                            [0.103, -0.275],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.058, -0.564],
                            [0.09, -0.36],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.09, -0.36],
                            [0.076, -0.448],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.09, -0.411],
                            [-0.076, -0.492],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.058, -0.597],
                            [-0.09, -0.411],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.076, -0.492],
                            [-0.103, -0.334],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.103, -0.334],
                            [-0.058, -0.597],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.103, -0.334],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.058, -0.597],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.492],
                            [0, -0.431],
                            [-0.103, -0.334],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.09, -0.411],
                            [-0.058, -0.597],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.09, -0.411],
                            [0, -0.431],
                            [-0.076, -0.492],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.434, -0.668],
                            [0, -0.498],
                            [-0.058, -0.597],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.434, -0.668],
                            [-0.058, -0.597],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.058, -0.597],
                            [-0.434, -0.668],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.434, -0.668],
                            [-0.058, -0.597],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.434, -0.668],
                            [-0.058, -0.564],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.058, -0.564],
                            [-0.434, -0.668],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.434, -0.668],
                            [-0.058, -0.564],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.434, -0.668],
                            [0, -0.498],
                            [-0.058, -0.564],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.09, -0.36],
                            [0, -0.431],
                            [-0.076, -0.448],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.09, -0.36],
                            [-0.058, -0.564],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.448],
                            [0, -0.431],
                            [-0.103, -0.275],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.103, -0.275],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.058, -0.564],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.103, -0.275],
                            [-0.058, -0.564],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.076, -0.448],
                            [-0.103, -0.275],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.058, -0.564],
                            [-0.09, -0.36],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.09, -0.36],
                            [-0.076, -0.448],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now the knees: fold both back legs down, press hard, and open them again.',
                he: 'עכשיו הברכיים: קפלו את שתי הרגליים האחוריות כלפי מטה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'the same on both sides',
                he: 'אותו דבר בשני הצדדים',
            },
            diagram: {
                scale: 221,
                origin: [200, 62],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.465, -0.595],
                            [0, -0.53],
                            [-0.076, -0.618],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.465, -0.595],
                            [0, -0.53],
                            [0.076, -0.618],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.068],
                            [0, -0.505],
                            [-0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.068],
                            [0, -0.505],
                            [0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [0.266, -0.648],
                        to: [0.168, -0.518],
                    },
                    {
                        kind: 'arrow',
                        from: [0.436, -0.594],
                        to: [0.167, -0.796],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.266, -0.648],
                        to: [-0.168, -0.518],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.436, -0.594],
                        to: [-0.167, -0.796],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the lower part of each leg down between its layers, along that crease. Press flat.',
                he: 'דחפו את החלק התחתון של כל רגל כלפי מטה בין השכבות שלה, לאורך אותו קו. השטיחו.',
            },
            tip: {
                en: 'bent knees',
                he: 'ברכיים כפופות',
            },
            diagram: {
                scale: 221,
                origin: [200, 64],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.079, -0.547],
                            [0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.238, -0.552],
                            [0.079, -0.547],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.079, -0.547],
                            [0.238, -0.552],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.238, -0.552],
                            [0.079, -0.547],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.231, -0.776],
                            [0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.238, -0.552],
                            [0.231, -0.776],
                            [0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.231, -0.776],
                            [0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.231, -0.776],
                            [0.198, -0.524],
                            [0.238, -0.552],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.231, -0.776],
                            [0.198, -0.524],
                            [0.238, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.231, -0.776],
                            [0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.238, -0.572],
                            [0.231, -0.776],
                            [0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.231, -0.776],
                            [0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.238, -0.572],
                            [0.079, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.079, -0.58],
                            [0.238, -0.572],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.238, -0.572],
                            [0.079, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.079, -0.58],
                            [0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.079, -0.547],
                            [-0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.238, -0.552],
                            [-0.079, -0.547],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.079, -0.547],
                            [-0.238, -0.552],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.238, -0.552],
                            [-0.079, -0.547],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.231, -0.776],
                            [-0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.238, -0.552],
                            [-0.231, -0.776],
                            [-0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.231, -0.776],
                            [-0.238, -0.552],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.231, -0.776],
                            [-0.198, -0.524],
                            [-0.238, -0.552],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.231, -0.776],
                            [-0.198, -0.524],
                            [-0.238, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.231, -0.776],
                            [-0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.238, -0.572],
                            [-0.231, -0.776],
                            [-0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.231, -0.776],
                            [-0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.238, -0.572],
                            [-0.079, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.079, -0.58],
                            [-0.238, -0.572],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.238, -0.572],
                            [-0.079, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.079, -0.58],
                            [-0.238, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now the feet: fold both tips out to the sides, press hard, and open them again.',
                he: 'עכשיו כפות הרגליים: קפלו את שני הקצוות החוצה לצדדים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'long frog feet',
                he: 'כפות רגליים ארוכות של צפרדע',
            },
            diagram: {
                scale: 221,
                origin: [200, 59],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [-0.16, -0.825],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0.16, -0.825],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.068],
                            [0, -0.505],
                            [-0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.068],
                            [0, -0.505],
                            [0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [0.147, -0.684],
                        to: [0.216, -0.788],
                    },
                    {
                        kind: 'arrow',
                        from: [0.163, -0.815],
                        to: [0.26, -0.75],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.147, -0.684],
                        to: [-0.216, -0.788],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.163, -0.815],
                        to: [-0.26, -0.75],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push both tips out between their layers, along that crease. Press flat.',
                he: 'דחפו את שני הקצוות החוצה בין השכבות שלהם, לאורך אותו קו. השטיחו.',
            },
            tip: {
                en: 'now it can jump',
                he: 'עכשיו היא יכולה לקפוץ',
            },
            diagram: {
                scale: 221,
                origin: [200, 72],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.58],
                            [0.236, -0.572],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.184, -0.705],
                            [0.226, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.226, -0.58],
                            [0.184, -0.705],
                            [0.174, -0.682],
                            [0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.184, -0.705],
                            [0.226, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, -0.682],
                            [0.198, -0.524],
                            [0.226, -0.58],
                            [0.184, -0.705],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, -0.682],
                            [0.198, -0.524],
                            [0.226, -0.561],
                            [0.184, -0.698],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.184, -0.698],
                            [0.226, -0.561],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.226, -0.561],
                            [0.184, -0.698],
                            [0.174, -0.682],
                            [0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.184, -0.698],
                            [0.226, -0.561],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.184, -0.705],
                            [-0.226, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.226, -0.58],
                            [-0.184, -0.705],
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.184, -0.705],
                            [-0.226, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                            [-0.226, -0.58],
                            [-0.184, -0.705],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                            [-0.226, -0.561],
                            [-0.184, -0.698],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.184, -0.698],
                            [-0.226, -0.561],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.226, -0.561],
                            [-0.184, -0.698],
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.184, -0.698],
                            [-0.226, -0.561],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.58],
                            [0.236, -0.572],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.094, -0.497],
                            [-0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.232, -0.064],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.064],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.094, -0.497],
                            [0.232, -0.064],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.232, -0.064],
                            [0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.064],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Bend the arms too: fold both tips out to the sides, press hard, and open them again.',
                he: 'כופפו גם את הידיים: קפלו את שני הקצוות החוצה לצדדים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'like the feet',
                he: 'כמו כפות הרגליים',
            },
            diagram: {
                scale: 221,
                origin: [200, 67],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.271, -0.752],
                            [-0.174, -0.726],
                            [-0.188, -0.747],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.271, -0.752],
                            [0.174, -0.726],
                            [0.188, -0.747],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [-0.174, -0.726],
                            [-0.188, -0.747],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0.174, -0.726],
                            [0.188, -0.747],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.232, -0.068],
                            [0, -0.505],
                            [-0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.232, -0.068],
                            [0, -0.505],
                            [0.094, -0.528],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [0.099, -0.268],
                        to: [0.232, -0.18],
                    },
                    {
                        kind: 'arrow',
                        from: [0.224, -0.087],
                        to: [0.315, -0.223],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.099, -0.268],
                        to: [-0.232, -0.18],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.224, -0.087],
                        to: [-0.315, -0.223],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push both tips out between their layers, along that crease. Press flat.',
                he: 'דחפו את שני הקצוות החוצה בין השכבות שלהם, לאורך אותו קו. השטיחו.',
            },
            tip: {
                en: 'the last reverse fold',
                he: 'הקיפול ההפוך האחרון',
            },
            diagram: {
                scale: 221,
                origin: [200, 72],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.188, -0.702],
                            [-0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.236, -0.572],
                            [-0.188, -0.702],
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.188, -0.702],
                            [-0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.188, -0.702],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.58],
                            [0.236, -0.572],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.188, -0.702],
                            [0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.236, -0.572],
                            [0.188, -0.702],
                            [0.174, -0.682],
                            [0.198, -0.524],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.188, -0.702],
                            [0.236, -0.572],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, -0.682],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.188, -0.702],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.188, -0.702],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.188, -0.702],
                            [-0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.236, -0.572],
                            [-0.188, -0.702],
                            [-0.174, -0.682],
                            [-0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [-0.174, -0.682],
                            [-0.188, -0.702],
                            [-0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.174, -0.682],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.188, -0.702],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.188, -0.702],
                            [0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.236, -0.572],
                            [0.188, -0.702],
                            [0.174, -0.682],
                            [0.198, -0.524],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0.174, -0.682],
                            [0.188, -0.702],
                            [0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                            [-0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [-0.198, -0.524],
                            [-0.236, -0.572],
                            [-0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.524],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.076, -0.58],
                            [0.236, -0.572],
                            [0.198, -0.524],
                            [0, -0.498],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0.198, -0.524],
                            [0.236, -0.572],
                            [0.076, -0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.524],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.236, -0.572],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [-0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [-0.076, -0.58],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.498],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.076, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.498],
                            [0.076, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.076, -0.58],
                            [0, -0.498],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.498],
                            [0.076, -0.58],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0, -0.475],
                            [0.074, -0.507],
                            [0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.141, -0.226],
                            [0.185, -0.198],
                            [0.074, -0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.074, -0.507],
                            [0.185, -0.198],
                            [0.141, -0.226],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.141, -0.226],
                            [0.185, -0.198],
                            [0.074, -0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0.327, -0.173],
                            [0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.185, -0.198],
                            [0.327, -0.173],
                            [0.141, -0.226],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0.327, -0.173],
                            [0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.327, -0.173],
                            [0.141, -0.226],
                            [0.185, -0.198],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.327, -0.173],
                            [0.141, -0.226],
                            [0.185, -0.186],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0.327, -0.173],
                            [0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.185, -0.186],
                            [0.327, -0.173],
                            [0.141, -0.226],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0.327, -0.173],
                            [0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.141, -0.226],
                            [0.185, -0.186],
                            [0.074, -0.466],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.074, -0.466],
                            [0.185, -0.186],
                            [0.141, -0.226],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0.141, -0.226],
                            [0.185, -0.186],
                            [0.074, -0.466],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.226],
                            [0, -0.475],
                            [0.074, -0.466],
                            [0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [0, -0.475],
                            [-0.074, -0.507],
                            [-0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.141, -0.226],
                            [-0.185, -0.198],
                            [-0.074, -0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.074, -0.507],
                            [-0.185, -0.198],
                            [-0.141, -0.226],
                            [0, -0.475],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.141, -0.226],
                            [-0.185, -0.198],
                            [-0.074, -0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [-0.327, -0.173],
                            [-0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.185, -0.198],
                            [-0.327, -0.173],
                            [-0.141, -0.226],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [-0.327, -0.173],
                            [-0.185, -0.198],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.327, -0.173],
                            [-0.141, -0.226],
                            [-0.185, -0.198],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.327, -0.173],
                            [-0.141, -0.226],
                            [-0.185, -0.186],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [-0.327, -0.173],
                            [-0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.185, -0.186],
                            [-0.327, -0.173],
                            [-0.141, -0.226],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [-0.327, -0.173],
                            [-0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.141, -0.226],
                            [-0.185, -0.186],
                            [-0.074, -0.466],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.074, -0.466],
                            [-0.185, -0.186],
                            [-0.141, -0.226],
                            [0, -0.475],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [-0.141, -0.226],
                            [-0.185, -0.186],
                            [-0.074, -0.466],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.226],
                            [0, -0.475],
                            [-0.074, -0.466],
                            [-0.185, -0.186],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, -0.385],
                            [0, -0.431],
                            [0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [0.117, -0.385],
                            [0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.099, -0.47],
                            [0, -0.431],
                            [0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.305],
                            [0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [0.099, -0.47],
                            [0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [0.094, -0.497],
                            [0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [0.117, -0.385],
                            [0.099, -0.47],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.117, -0.385],
                            [0, -0.431],
                            [-0.099, -0.47],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.475],
                            [0, -0.431],
                            [-0.117, -0.385],
                            [-0.094, -0.497],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.099, -0.47],
                            [0, -0.431],
                            [-0.134, -0.305],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.134, -0.305],
                            [0, -0.431],
                            [0, -0.475],
                            [-0.094, -0.497],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.305],
                            [-0.094, -0.497],
                            [0, -0.475],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.47],
                            [-0.099, -0.47],
                            [-0.134, -0.305],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.275],
                            [0, -0.475],
                            [-0.094, -0.497],
                            [-0.117, -0.385],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.47],
                            [0, -0.275],
                            [-0.117, -0.385],
                            [-0.099, -0.47],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Your frog is ready. Pull its back and its belly gently apart, so it gets round.',
                he: 'הצפרדע מוכנה. משכו בעדינות את הגב ואת הבטן זה מזה, כדי שתהיה עגולה.',
            },
            tip: {
                en: 'ribbit!',
                he: 'קוואק!',
            },
            diagram: {
                scale: 260,
                origin: [200, 52],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.271, -0.752],
                            [-0.174, -0.726],
                            [-0.188, -0.747],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [-0.174, -0.726],
                            [-0.188, -0.747],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.198, -0.558],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [-0.076, -0.618],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.24],
                            [-0.335, -0.223],
                            [-0.19, -0.207],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.271, -0.752],
                            [0.174, -0.726],
                            [0.188, -0.747],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0.174, -0.726],
                            [0.188, -0.747],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.198, -0.558],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.236, -0.608],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.076, -0.618],
                            [0, -0.53],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.53],
                            [0.076, -0.618],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.24],
                            [0.335, -0.223],
                            [0.19, -0.207],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.141, -0.24],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.19, -0.207],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.141, -0.24],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.19, -0.207],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.134, -0.324],
                            [0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.099, -0.5],
                            [0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [0.094, -0.528],
                            [0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.117, -0.41],
                            [0.099, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.134, -0.324],
                            [-0.094, -0.528],
                            [0, -0.505],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.099, -0.5],
                            [-0.134, -0.324],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -0.505],
                            [-0.094, -0.528],
                            [-0.117, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.117, -0.41],
                            [-0.099, -0.5],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
    ],
};
