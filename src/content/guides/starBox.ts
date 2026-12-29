// Made by scripts/guides/build.mjs from models/star-box.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { squareBase } from '../basics/squareBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const starBox: Guide = {
    id: 'star-box',
    name: {
        en: 'Star Box',
        he: 'קופסת כוכב',
    },
    description: {
        en: 'A little box with four points, like a star. Good for candies and small treasures.',
        he: 'קופסה קטנה עם ארבעה חודים, כמו כוכב. מתאימה לסוכריות ולאוצרות קטנים.',
    },
    coverAlt: {
        en: 'An open paper box with a square floor and four white points around its rim.',
        he: 'קופסת נייר פתוחה עם תחתית מרובעת וארבעה חודים לבנים סביב השפה.',
    },
    level: 2,
    sheets: 1,
    minutes: 15,
    tape: 'stripes',
    paperColor: '#E3A66F',
    flapColor: '#D18F55',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 192],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.05, -0.242],
                    [0.411, -0.03],
                    [0.05, 0.242],
                    [-0.411, 0.03],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.05, 0.242],
                    [-0.411, 0.03],
                    [-0.254, 0.218],
                    [0.031, 0.348],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0.411, -0.03],
                    [0.05, 0.242],
                    [0.031, 0.348],
                    [0.254, 0.181],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0.031, 0.348],
                    [-0.254, 0.218],
                    [-0.372, 0.565],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.254, 0.181],
                    [0.031, 0.348],
                    [0.476, 0.503],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.411, 0.03],
                    [-0.05, -0.242],
                    [-0.031, 0.05],
                    [-0.254, 0.218],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.05, -0.242],
                    [0.411, -0.03],
                    [0.254, 0.181],
                    [-0.031, 0.05],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.167, 0.067],
                    [-0.031, 0.05],
                    [-0.254, 0.218],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.13, 0.046],
                    [0.254, 0.181],
                    [-0.031, 0.05],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.411, 0.03],
                    [-0.167, 0.067],
                    [-0.254, 0.218],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.411, -0.03],
                    [0.13, 0.046],
                    [0.254, 0.181],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.05, -0.242],
                    [-0.167, 0.067],
                    [-0.031, 0.05],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.05, -0.242],
                    [0.13, 0.046],
                    [-0.031, 0.05],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.254, 0.218],
                    [-0.031, 0.05],
                    [-0.476, 0.066],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.031, 0.05],
                    [0.254, 0.181],
                    [0.372, 0.005],
                ],
                face: 'back',
            },
        ],
    },
    steps: [
        ...stepsOfBase(squareBase),
        {
            instruction: {
                en: 'Turn the base upside down, so the four open corners look up.',
                he: 'סובבו את הבסיס מלמעלה למטה, כך שארבע הפינות הפתוחות יביטו למעלה.',
            },
            tip: {
                en: 'the open side will be the top of the box',
                he: 'הצד הפתוח יהיה החלק העליון של הקופסה',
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
                    {
                        kind: 'arrow',
                        from: [0.58, -0.8],
                        to: [0.58, -0.2],
                        bend: 0.5,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.58, -0.2],
                        to: [-0.58, -0.8],
                        bend: 0.5,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both upper edges of the front flaps to the line in the middle.',
                he: 'קפלו את שתי הצלעות העליונות של הדשים הקדמיים אל הקו שבאמצע.',
            },
            tip: {
                en: 'like a kite',
                he: 'כמו עפיפון',
            },
            diagram: {
                scale: 246,
                origin: [200, 273],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 1], to: [0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [0.4, 0.6],
                        to: [0.04, 0.52],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, 1], to: [-0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [-0.4, 0.6],
                        to: [-0.04, 0.52],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Each small flap is a pocket. Put a finger into the right one, and start to open it to the right.',
                he: 'כל דש קטן הוא כיס. הכניסו אצבע לכיס הימני, והתחילו לפתוח אותו ימינה.',
            },
            tip: {
                en: 'only the front layer moves',
                he: 'רק השכבה הקדמית זזה',
            },
            diagram: {
                scale: 246,
                origin: [200, 273],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.293],
                            [-0.293, 0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.293],
                            [0.293, 0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.07, 0.62],
                        to: [0.46, 0.7],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Press the pocket flat, so the white inside shows at the top.',
                he: 'באמצע הקיפול זה נראה כך. השטיחו את הכיס, כך שהצד הלבן ייראה למעלה.',
            },
            tip: {
                en: 'a squash fold',
                he: 'קיפול מעיכה',
            },
            diagram: {
                scale: 246,
                origin: [200, 257],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.489, 0.485],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.489, 0.485],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.254],
                            [-0.286, 0.284],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.254],
                            [-0.286, 0.284],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.489, 0.381],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.489, 0.381],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0.155, 0.543],
                            [0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0.155, 0.543],
                            [0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0.177, 0.469],
                            [0.354, 0.515],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the left pocket in the same way, and press it flat.',
                he: 'פתחו באותו אופן את הכיס השמאלי, והשטיחו אותו.',
            },
            tip: {
                en: 'both sides match',
                he: 'שני הצדדים זהים',
            },
            diagram: {
                scale: 246,
                origin: [200, 257],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.489, 0.381],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.489, 0.381],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.489, 0.485],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.489, 0.485],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0.354, 0.59],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [0.286, 0.284],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0.177, 0.507],
                            [0.354, 0.59],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0, 0.423],
                            [0.177, 0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [-0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [-0.155, 0.543],
                            [-0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [-0.155, 0.543],
                            [-0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [-0.177, 0.469],
                            [-0.354, 0.515],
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
                scale: 219,
                origin: [200, 274],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 1.13] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both upper edges to the line in the middle on this side too.',
                he: 'קפלו גם בצד הזה את שתי הצלעות העליונות אל הקו שבאמצע.',
            },
            tip: {
                en: 'same as before',
                he: 'כמו קודם',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, 0.5],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 1], to: [0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [0.4, 0.6],
                        to: [0.04, 0.52],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, 1], to: [-0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [-0.4, 0.6],
                        to: [-0.04, 0.52],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the right pocket, and press it flat.',
                he: 'פתחו את הכיס הימני, והשטיחו אותו.',
            },
            tip: {
                en: 'the third pocket',
                he: 'הכיס השלישי',
            },
            diagram: {
                scale: 219,
                origin: [200, 245],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.284],
                            [0, 0.423],
                            [-0.177, 0.507],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.284],
                            [-0.177, 0.507],
                            [-0.354, 0.59],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [-0.286, 0.284],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [-0.354, 0.59],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.254],
                            [-0.286, 0.284],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.254],
                            [-0.286, 0.284],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0, 0.423],
                            [0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0.177, 0.469],
                            [0.354, 0.515],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0.155, 0.543],
                            [0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0.155, 0.543],
                            [0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.223],
                            [0.177, 0.469],
                            [0.354, 0.515],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the left pocket, and press it flat.',
                he: 'פתחו את הכיס השמאלי, והשטיחו אותו.',
            },
            tip: {
                en: 'the last pocket',
                he: 'הכיס האחרון',
            },
            diagram: {
                scale: 219,
                origin: [200, 245],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [0, 0.423],
                            [-0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [-0.177, 0.469],
                            [-0.354, 0.515],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [-0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [-0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0, 0.423],
                            [0.177, 0.507],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0.177, 0.507],
                            [0.354, 0.59],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [0.286, 0.284],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0.354, 0.59],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0.354, 0.59],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.286, 0.284],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [0, 0.423],
                            [0.286, 0.284],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0.177, 0.507],
                            [0.354, 0.59],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.286, 0.284],
                            [0, 0.423],
                            [0.177, 0.507],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [-0.354, 0.515],
                            [0, 0.866],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.286, 0.223],
                            [0, 0.866],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.866],
                            [-0.155, 0.543],
                            [-0.286, 0.223],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [-0.155, 0.543],
                            [-0.177, 0.469],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.286, 0.223],
                            [-0.177, 0.469],
                            [-0.354, 0.515],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front corner down, as far as it goes.',
                he: 'קפלו את הפינה הקדמית כלפי מטה, עד כמה שאפשר.',
            },
            tip: {
                en: 'the first point of the star',
                he: 'החוד הראשון של הכוכב',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.181, 0.563],
                        to: [0.181, 0.563],
                    },
                    { kind: 'arrow', from: [0, 0.95], to: [0, 0.2], bend: 0.3 },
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
                scale: 219,
                origin: [200, 274],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [0.293, 0.293],
                            [0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'turnOver', at: [0, 1.13] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front corner down on this side too.',
                he: 'קפלו גם בצד הזה את הפינה הקדמית כלפי מטה.',
            },
            tip: {
                en: 'the second point',
                he: 'החוד השני',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.181, 0.563],
                        to: [0.181, 0.563],
                    },
                    { kind: 'arrow', from: [0, 0.95], to: [0, 0.2], bend: 0.3 },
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
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [0.293, 0.293],
                            [0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.24, 0.4],
                        to: [-0.24, 0.4],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.3, 0.75],
                        to: [0.3, 0.75],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now the front is smooth. Fold both upper edges to the line in the middle.',
                he: 'עכשיו החזית חלקה. קפלו את שתי הצלעות העליונות אל הקו שבאמצע.',
            },
            tip: {
                en: 'press hard, it is thick',
                he: 'להדק חזק, זה עבה',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 1], to: [0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [0.4, 0.68],
                        to: [0.04, 0.6],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, 1], to: [-0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [-0.4, 0.68],
                        to: [-0.04, 0.6],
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
                scale: 219,
                origin: [200, 274],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [-0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0.362, 0.638],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 1.13] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both upper edges to the line in the middle on this side too.',
                he: 'קפלו גם בצד הזה את שתי הצלעות העליונות אל הקו שבאמצע.',
            },
            tip: {
                en: 'a tall narrow kite',
                he: 'עפיפון גבוה וצר',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.362, 0.638],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 1], to: [0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [0.4, 0.68],
                        to: [0.04, 0.6],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, 1], to: [-0.293, 0.293] },
                    {
                        kind: 'arrow',
                        from: [-0.4, 0.68],
                        to: [-0.04, 0.6],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front corner down.',
                he: 'קפלו את הפינה הקדמית כלפי מטה.',
            },
            tip: {
                en: 'the third point',
                he: 'החוד השלישי',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.181, 0.563],
                        to: [0.181, 0.563],
                    },
                    { kind: 'arrow', from: [0, 0.95], to: [0, 0.2], bend: 0.3 },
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
                scale: 219,
                origin: [200, 274],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [0.293, 0.293],
                            [0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'turnOver', at: [0, 1.13] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the last corner down.',
                he: 'קפלו את הפינה האחרונה כלפי מטה.',
            },
            tip: {
                en: 'four points are ready',
                he: 'ארבעה חודים מוכנים',
            },
            diagram: {
                scale: 219,
                origin: [200, 260],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [-0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0, 1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0, 0.489],
                            [0.293, 0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.181, 0.563],
                        to: [0.181, 0.563],
                    },
                    { kind: 'arrow', from: [0, 0.95], to: [0, 0.2], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom tip up, between the two side corners, press hard, and open it again.',
                he: 'קפלו את הקצה התחתון כלפי מעלה, בין שתי הפינות שבצדדים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this will be the floor',
                he: 'זו תהיה התחתית',
            },
            diagram: {
                scale: 219,
                origin: [200, 212],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [0.293, 0.293],
                            [0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'valley',
                        from: [-0.293, 0.293],
                        to: [0.293, 0.293],
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, 0.02],
                        to: [0.02, 0.5],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the front point and the back point apart, and push the bottom flat from the inside with a finger.',
                he: 'משכו את החוד הקדמי ואת החוד האחורי זה מזה, ודחפו את התחתית מבפנים עם אצבע עד שתהיה שטוחה.',
            },
            tip: {
                en: 'slowly, it opens by itself',
                he: 'לאט, זה נפתח כמעט לבד',
            },
            diagram: {
                scale: 219,
                origin: [200, 221],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [-0.293, 0.293],
                            [-0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.293, 0.293],
                            [0, 0.489],
                            [-0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, 0.293],
                            [0.181, 0.563],
                            [0, 0.563],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.563],
                            [0, 0.489],
                            [0.293, 0.293],
                            [0.181, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, 0.293],
                            [0, 0.489],
                            [0.181, 0.563],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.181, 0.563],
                            [0, 0.127],
                            [0, 0.563],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.2],
                        to: [0, -0.2],
                        bend: 0.25,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.05, 0.56],
                        to: [0.05, 0.85],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pinch the corners of the floor, so the box stands straight.',
                he: 'הדקו באצבעות את פינות התחתית, כדי שהקופסה תעמוד ישר.',
            },
            tip: {
                en: 'fill it with something sweet',
                he: 'למלא במשהו מתוק',
            },
            diagram: {
                scale: 260,
                origin: [200, 192],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.05, -0.242],
                            [0.411, -0.03],
                            [0.05, 0.242],
                            [-0.411, 0.03],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.05, 0.242],
                            [-0.411, 0.03],
                            [-0.254, 0.218],
                            [0.031, 0.348],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.411, -0.03],
                            [0.05, 0.242],
                            [0.031, 0.348],
                            [0.254, 0.181],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.031, 0.348],
                            [-0.254, 0.218],
                            [-0.372, 0.565],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.254, 0.181],
                            [0.031, 0.348],
                            [0.476, 0.503],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.411, 0.03],
                            [-0.05, -0.242],
                            [-0.031, 0.05],
                            [-0.254, 0.218],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.05, -0.242],
                            [0.411, -0.03],
                            [0.254, 0.181],
                            [-0.031, 0.05],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.167, 0.067],
                            [-0.031, 0.05],
                            [-0.254, 0.218],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.13, 0.046],
                            [0.254, 0.181],
                            [-0.031, 0.05],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.411, 0.03],
                            [-0.167, 0.067],
                            [-0.254, 0.218],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.411, -0.03],
                            [0.13, 0.046],
                            [0.254, 0.181],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.05, -0.242],
                            [-0.167, 0.067],
                            [-0.031, 0.05],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.05, -0.242],
                            [0.13, 0.046],
                            [-0.031, 0.05],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.254, 0.218],
                            [-0.031, 0.05],
                            [-0.476, 0.066],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.031, 0.05],
                            [0.254, 0.181],
                            [0.372, 0.005],
                        ],
                        face: 'back',
                    },
                ],
            },
        },
    ],
};
