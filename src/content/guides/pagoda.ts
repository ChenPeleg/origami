// Made by scripts/guides/build.mjs from models/pagoda.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { waterbombBase } from '../basics/waterbombBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const pagoda: Guide = {
    id: 'pagoda',
    name: {
        en: 'Pagoda Tower',
        he: 'מגדל פגודה',
    },
    description: {
        en: 'One floor of an old Chinese tower, with a wide white roof. Fold a few and stack them.',
        he: 'קומה אחת של מגדל סיני עתיק, עם גג לבן רחב. קפלו כמה וערמו אותן זו על זו.',
    },
    coverAlt: {
        en: 'A folded paper tower floor with a pointed top and a wide white roof edge.',
        he: 'קומת מגדל מנייר מקופל עם ראש מחודד ושולי גג לבנים ורחבים.',
    },
    level: 2,
    sheets: 1,
    minutes: 15,
    tape: 'bands',
    paperColor: '#E0BE62',
    flapColor: '#CDA848',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 58],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [-0.354, -0.354],
                    [0, -0.707],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.707],
                    [-0.177, -0.707],
                    [-0.177, -0.177],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.177, -0.177],
                    [-0.177, -0.53],
                    [0, -0.53],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.53],
                    [-0.177, -0.53],
                    [-0.354, -0.354],
                    [0, -0.354],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.354],
                    [0.354, -0.354],
                    [0, -0.707],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.707],
                    [0.177, -0.707],
                    [0.177, -0.177],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.177, -0.177],
                    [0.177, -0.53],
                    [0, -0.53],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.53],
                    [0.177, -0.53],
                    [0.354, -0.354],
                    [0, -0.354],
                ],
                face: 'back',
            },
        ],
    },
    steps: [
        ...stepsOfBase(waterbombBase),
        {
            instruction: {
                en: 'Fold the bottom corners of the front layer up to the top point.',
                he: 'קפלו את הפינות התחתונות של השכבה הקדמית כלפי מעלה, אל הקצה העליון.',
            },
            tip: {
                en: 'a square on its corner',
                he: 'ריבוע על הפינה שלו',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -0.707], to: [0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [0.658, -0.693],
                        to: [0.028, -0.042],
                        bend: 0.35,
                    },
                    { kind: 'valley', from: [0, -0.707], to: [-0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [-0.658, -0.693],
                        to: [-0.028, -0.042],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The right flap has two layers. Hold its front layer at the top point, and pull it down to the bottom point, so the flap opens.',
                he: 'לדש הימני יש שתי שכבות. אחזו בשכבה הקדמית שלו בקצה העליון, ומשכו אותה למטה אל הקצה התחתון, כך שהדש ייפתח.',
            },
            tip: {
                en: 'a finger inside helps',
                he: 'אצבע בפנים עוזרת',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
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
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, 0],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.035, -0.035],
                        to: [0.035, -0.672],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Press the flap flat into a square.',
                he: 'באמצע הקיפול זה נראה כך. השטיחו את הדש לריבוע.',
            },
            tip: {
                en: 'a squash fold',
                he: 'קיפול מעיכה',
            },
            diagram: {
                scale: 246,
                origin: [200, 61],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.683, -0.602],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.683, -0.602],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, 0],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, 0],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.683, -0.727],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.683, -0.727],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0.223, -0.69],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [-0.086, -0.556],
                            [0.223, -0.69],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [-0.086, -0.556],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the left flap down in the same way, and press it flat into a square.',
                he: 'משכו למטה באותו אופן את הדש השמאלי, והשטיחו אותו לריבוע.',
            },
            tip: {
                en: 'now it looks like a house',
                he: 'עכשיו זה נראה כמו בית',
            },
            diagram: {
                scale: 246,
                origin: [200, 61],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.683, -0.727],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.683, -0.727],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.683, -0.602],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.683, -0.602],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0.342, -0.633],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.664],
                            [0.342, -0.633],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [-0.223, -0.69],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0.086, -0.556],
                            [-0.223, -0.69],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0.086, -0.556],
                        ],
                        face: 'flap',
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
                scale: 246,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.707],
                            [-0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.707],
                            [0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.18] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two bottom corners up to the top point on this side too.',
                he: 'קפלו גם בצד הזה את שתי הפינות התחתונות כלפי מעלה, אל הקצה העליון.',
            },
            tip: {
                en: 'as before',
                he: 'כמו קודם',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -0.707], to: [0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [0.658, -0.693],
                        to: [0.028, -0.042],
                        bend: 0.35,
                    },
                    { kind: 'valley', from: [0, -0.707], to: [-0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [-0.658, -0.693],
                        to: [-0.028, -0.042],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the front layer of the right flap down, and press the flap flat into a square.',
                he: 'משכו למטה את השכבה הקדמית של הדש הימני, והשטיחו את הדש לריבוע.',
            },
            tip: {
                en: 'the third square',
                he: 'הריבוע השלישי',
            },
            diagram: {
                scale: 246,
                origin: [200, 64],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, -0.664],
                            [-0.342, -0.633],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [-0.342, -0.633],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, 0],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.301],
                            [0, 0],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.664],
                            [0.342, -0.696],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0.342, -0.696],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0.223, -0.69],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [-0.086, -0.556],
                            [0.223, -0.69],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.364],
                            [0, -0.332],
                            [-0.086, -0.556],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Do the same with the left flap.',
                he: 'עשו אותו דבר עם הדש השמאלי.',
            },
            tip: {
                en: 'four squares are ready',
                he: 'ארבעה ריבועים מוכנים',
            },
            diagram: {
                scale: 246,
                origin: [200, 64],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.664],
                            [-0.342, -0.696],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [-0.342, -0.696],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.664],
                            [0.342, -0.633],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0.342, -0.633],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0.342, -0.633],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.342, -0.301],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.664],
                            [0.342, -0.633],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, -0.301],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.342, -0.364],
                            [0, -0.664],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0, -0.664],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [-0.223, -0.69],
                            [0, -0.664],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0.086, -0.556],
                            [-0.223, -0.69],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.342, -0.364],
                            [0, -0.332],
                            [0.086, -0.556],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני.',
            },
            tip: {
                en: 'like pages of a book',
                he: 'כמו דפים בספר',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.707],
                            [-0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.707],
                            [0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.297, -0.566],
                        to: [-0.297, -0.566],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.297, -0.247],
                        to: [0.297, -0.247],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now the front is smooth. Fold the left and right sides in, so they meet in the middle.',
                he: 'עכשיו החזית חלקה. קפלו פנימה את הצד השמאלי ואת הצד הימני, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'all the layers of the flap together',
                he: 'את כל השכבות של הדש יחד',
            },
            diagram: {
                scale: 246,
                origin: [200, 59],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.177, -0.141],
                        to: [0.177, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [0.339, -0.495],
                        to: [0.021, -0.495],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.177, -0.141],
                        to: [-0.177, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.339, -0.495],
                        to: [-0.021, -0.495],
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
                en: 'now the other side',
                he: 'עכשיו הצד השני',
            },
            diagram: {
                scale: 246,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.707],
                            [-0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [0, -0.707],
                            [-0.177, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.53],
                            [-0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.707],
                            [0.354, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0, -0.707],
                            [0.177, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.177, -0.53],
                            [0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.177, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.18] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both sides in to the middle on this side too.',
                he: 'קפלו גם בצד הזה את שני הצדדים פנימה אל האמצע.',
            },
            tip: {
                en: 'a narrow house',
                he: 'בית צר',
            },
            diagram: {
                scale: 246,
                origin: [200, 59],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.177, -0.141],
                        to: [0.177, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [0.339, -0.495],
                        to: [0.021, -0.495],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.177, -0.141],
                        to: [-0.177, -0.742],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.339, -0.495],
                        to: [-0.021, -0.495],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני.',
            },
            tip: {
                en: 'like pages of a book',
                he: 'כמו דפים בספר',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [0, -0.707],
                            [-0.177, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.53],
                            [-0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.177, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0, -0.707],
                            [0.177, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.177, -0.53],
                            [0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.177, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.148, -0.566],
                        to: [-0.148, -0.566],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.148, -0.247],
                        to: [0.148, -0.247],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now make the roof. Two square flaps are at the bottom, and a hidden edge lies under them. Hold the flaps, and pull them out to both sides.',
                he: 'עכשיו עושים את הגג. למטה יש שני דשים מרובעים, ומתחתיהם מסתתר קצה של הנייר. אחזו בדשים ומשכו אותם החוצה לשני הצדדים.',
            },
            tip: {
                en: 'gently, the white side comes out',
                he: 'בעדינות, הצד הלבן יוצא החוצה',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.53],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.53],
                            [0, -0.707],
                            [-0.177, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.53],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.53],
                            [0, -0.707],
                            [0.177, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.085, -0.53],
                        to: [0.368, -0.53],
                        bend: 0,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.085, -0.53],
                        to: [-0.368, -0.53],
                        bend: 0,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. The bottom edge in the middle comes up. Lay it across the front, and press everything flat.',
                he: 'באמצע הקיפול זה נראה כך. הקצה התחתון שבאמצע עולה למעלה. השכיבו אותו לרוחב החזית, והשטיחו הכול.',
            },
            tip: {
                en: 'a wide white roof',
                he: 'גג לבן ורחב',
            },
            diagram: {
                scale: 246,
                origin: [200, 71],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.32],
                            [0, -0.32],
                            [0, -0.641],
                            [-0.177, -0.481],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.481],
                            [0, -0.641],
                            [-0.177, -0.641],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.32],
                            [0, -0.32],
                            [0, -0.641],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.16],
                            [-0.177, -0.481],
                            [0, -0.641],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.16],
                            [-0.177, -0.641],
                            [0, -0.641],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [0, -0.32],
                            [0, -0.641],
                            [-0.177, -0.641],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [0, -0.32],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [-0.177, -0.32],
                            [-0.177, -0.481],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [-0.177, -0.481],
                            [-0.177, -0.641],
                            [0, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [-0.177, -0.32],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.32],
                            [0, -0.32],
                            [0, -0.641],
                            [0.177, -0.481],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.481],
                            [0, -0.641],
                            [0.177, -0.641],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.32],
                            [0, -0.32],
                            [0, -0.641],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.16],
                            [0.177, -0.481],
                            [0, -0.641],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.16],
                            [0.177, -0.641],
                            [0, -0.641],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0, -0.32],
                            [0, -0.641],
                            [0.177, -0.641],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0, -0.32],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [0.177, -0.32],
                            [0.177, -0.481],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [0.177, -0.481],
                            [0.177, -0.641],
                            [0, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [0.177, -0.32],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.216, -0.248],
                            [0.522, -0.643],
                            [0.216, -0.568],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.216, -0.248],
                            [0.354, -0.45],
                            [0.522, -0.643],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.216, -0.248],
                            [-0.522, -0.643],
                            [-0.216, -0.568],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.216, -0.248],
                            [-0.354, -0.45],
                            [-0.522, -0.643],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.481],
                            [0.354, -0.45],
                            [0.216, -0.248],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0.216, -0.248],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0.177, -0.641],
                            [0.216, -0.568],
                            [0.216, -0.248],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.481],
                            [-0.354, -0.45],
                            [-0.216, -0.248],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [-0.216, -0.248],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [-0.177, -0.641],
                            [-0.216, -0.568],
                            [-0.216, -0.248],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [0.177, -0.641],
                            [0.177, -0.16],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.16],
                            [0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [-0.177, -0.641],
                            [-0.177, -0.16],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.16],
                            [-0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [0.177, -0.481],
                            [0.354, -0.45],
                            [0, -0.45],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [-0.177, -0.481],
                            [-0.354, -0.45],
                            [0, -0.45],
                        ],
                        face: 'back',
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
                scale: 246,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [-0.177, -0.53],
                            [-0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [0.177, -0.53],
                            [0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    { kind: 'turnOver', at: [0, 0.18] },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the two flaps out on this side too, lay the edge across the front, and press flat.',
                he: 'משכו גם בצד הזה את שני הדשים החוצה, השכיבו את הקצה לרוחב החזית והשטיחו.',
            },
            tip: {
                en: 'the second roof',
                he: 'הגג השני',
            },
            diagram: {
                scale: 246,
                origin: [200, 71],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [-0.177, -0.481],
                            [-0.354, -0.32],
                            [0, -0.32],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.16],
                            [-0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [-0.177, -0.641],
                            [-0.177, -0.16],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [-0.177, -0.641],
                            [0, -0.641],
                            [0, -0.32],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [0, -0.32],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.481],
                            [-0.354, -0.32],
                            [0, -0.32],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [-0.354, -0.32],
                            [-0.354, -0.641],
                            [0, -0.641],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [0.177, -0.481],
                            [0.354, -0.32],
                            [0, -0.32],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.16],
                            [0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [0.177, -0.641],
                            [0.177, -0.16],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0.177, -0.641],
                            [0, -0.641],
                            [0, -0.32],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0, -0.32],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.481],
                            [0.354, -0.32],
                            [0, -0.32],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.32],
                            [0.354, -0.32],
                            [0.354, -0.641],
                            [0, -0.641],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.216, -0.248],
                            [0.522, -0.643],
                            [0.216, -0.568],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.216, -0.248],
                            [0.354, -0.45],
                            [0.522, -0.643],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.216, -0.248],
                            [-0.522, -0.643],
                            [-0.216, -0.568],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.216, -0.248],
                            [-0.354, -0.45],
                            [-0.522, -0.643],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.481],
                            [0.354, -0.45],
                            [0.216, -0.248],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0.216, -0.248],
                            [0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.16],
                            [0.177, -0.641],
                            [0.216, -0.568],
                            [0.216, -0.248],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.481],
                            [-0.354, -0.45],
                            [-0.216, -0.248],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [-0.216, -0.248],
                            [-0.177, -0.481],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.16],
                            [-0.177, -0.641],
                            [-0.216, -0.568],
                            [-0.216, -0.248],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [0.177, -0.641],
                            [0.177, -0.16],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.16],
                            [0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.641],
                            [-0.177, -0.641],
                            [-0.177, -0.16],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.16],
                            [-0.177, -0.481],
                            [0, -0.481],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [0.177, -0.481],
                            [0.354, -0.45],
                            [0, -0.45],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.481],
                            [-0.177, -0.481],
                            [-0.354, -0.45],
                            [0, -0.45],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני.',
            },
            tip: {
                en: 'like pages of a book',
                he: 'כמו דפים בספר',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [-0.177, -0.53],
                            [-0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [0.177, -0.53],
                            [0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'arrow',
                        from: [0.297, -0.566],
                        to: [-0.297, -0.566],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.297, -0.247],
                        to: [0.297, -0.247],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two bottom corners up to the middle.',
                he: 'קפלו את שתי הפינות התחתונות כלפי מעלה, אל האמצע.',
            },
            tip: {
                en: 'only the front layer',
                he: 'רק השכבה הקדמית',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -0.707], to: [0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [0.325, -0.679],
                        to: [0.035, -0.382],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -0.707], to: [-0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [-0.325, -0.679],
                        to: [-0.035, -0.382],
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
                en: 'now the other side',
                he: 'עכשיו הצד השני',
            },
            diagram: {
                scale: 246,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'turnOver', at: [0, 0.18] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two bottom corners up on this side too.',
                he: 'קפלו גם בצד הזה את שתי הפינות התחתונות כלפי מעלה.',
            },
            tip: {
                en: 'the last folds',
                he: 'הקיפולים האחרונים',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0.354, -0.707],
                            [0, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -0.707], to: [0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [0.325, -0.679],
                        to: [0.035, -0.382],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -0.707], to: [-0.354, -0.354] },
                    {
                        kind: 'arrow',
                        from: [-0.325, -0.679],
                        to: [-0.035, -0.382],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn one flap in front from right to left, and one flap at the back the other way.',
                he: 'העבירו דש אחד מלפנים מימין לשמאל, ודש אחד מאחור לכיוון השני.',
            },
            tip: {
                en: 'like pages of a book',
                he: 'כמו דפים בספר',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [-0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0, -0.354],
                            [-0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0.177, -0.707],
                            [0, -0.707],
                            [0, -0.354],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [0, -0.354],
                            [0.177, -0.53],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0, -0.354],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.283, -0.566],
                        to: [-0.283, -0.566],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.283, -0.247],
                        to: [0.283, -0.247],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'One floor is ready. Fold a few more, open the flaps a little, and stack them into a tower.',
                he: 'קומה אחת מוכנה. קפלו עוד כמה, פתחו מעט את הדשים וערמו אותן למגדל.',
            },
            tip: {
                en: 'smaller paper for the higher floors',
                he: 'נייר קטן יותר לקומות הגבוהות',
            },
            diagram: {
                scale: 260,
                origin: [200, 58],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [-0.177, -0.707],
                            [-0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.177, -0.177],
                            [-0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [-0.177, -0.53],
                            [-0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0.354, -0.354],
                            [0, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.707],
                            [0.177, -0.707],
                            [0.177, -0.177],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [0.177, -0.53],
                            [0, -0.53],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.53],
                            [0.177, -0.53],
                            [0.354, -0.354],
                            [0, -0.354],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
    ],
};
