// Made by scripts/guides/build.mjs from models/frog-base.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { squareBase } from './squareBase';
import { stepsOfBase } from './stepsOfBase';

export const frogBase: Guide = {
    id: 'frog-base',
    kind: 'base',
    name: {
        en: 'Frog Base',
        he: 'בסיס צפרדע',
    },
    description: {
        en: 'Four squash folds and four small petal folds. The lily and the classic frog start here.',
        he: 'ארבעה קיפולי מעיכה וארבעה קיפולי עלה כותרת קטנים. החבצלת והצפרדע הקלאסית מתחילות כאן.',
    },
    coverAlt: {
        en: 'A square of paper folded into a slim kite with many flaps and a small point in front.',
        he: 'ריבוע נייר מקופל לעפיפון צר עם הרבה דשים וקצה קטן מלפנים.',
    },
    level: 2,
    sheets: 1,
    minutes: 10,
    tape: 'stripes',
    paperColor: '#8FBF9F',
    flapColor: '#74AD87',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 248,
        origin: [200, 26],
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
        ],
    },
    steps: [
        ...stepsOfBase(squareBase),
        {
            instruction: {
                en: 'The open corners point at you. Lift the front flap on the right so it stands up, and open it between its two layers.',
                he: 'הפינות הפתוחות פונות אליכם. הרימו את הדש הקדמי בצד ימין עד שיעמוד, ופתחו אותו בין שתי השכבות שלו.',
            },
            tip: {
                en: 'put a finger inside',
                he: 'הכניסו אצבע פנימה',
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
                    { kind: 'valley', from: [0, 0], to: [0.313, -0.757] },
                    {
                        kind: 'arrow',
                        from: [0.46, -0.5],
                        to: [-0.08, -0.5],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Press it flat, so its folded edge lies on the middle line.',
                he: 'באמצע הקיפול זה נראה כך. השטיחו אותו, כך שהקצה המקופל שלו ישכב על קו האמצע.',
            },
            tip: {
                en: 'a squash fold',
                he: 'קיפול מעיכה',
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
                        ],
                        face: 'back',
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
                            [-0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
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
                            [0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.168, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.168, -0.707],
                            [0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, -0.55],
                        to: [-0.3, -0.62],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now there is a small kite in front. Turn the paper over, from side to side.',
                he: 'עכשיו יש עפיפון קטן מלפנים. הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'one flap is done',
                he: 'דש אחד מוכן',
            },
            diagram: {
                scale: 221,
                origin: [200, 53],
                shapes: [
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
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Do the same here: lift the front flap on the right, and open it between its two layers.',
                he: 'עשו אותו דבר גם כאן: הרימו את הדש הקדמי בצד ימין, ופתחו אותו בין שתי השכבות שלו.',
            },
            tip: {
                en: 'same move as before',
                he: 'אותה תנועה כמו קודם',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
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
                            [0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 0], to: [0.313, -0.757] },
                    {
                        kind: 'arrow',
                        from: [0.46, -0.5],
                        to: [-0.08, -0.5],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Press it flat, with its folded edge on the middle line.',
                he: 'השטיחו אותו, כשהקצה המקופל שלו על קו האמצע.',
            },
            tip: {
                en: 'two flaps are done',
                he: 'שני דשים מוכנים',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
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
                        face: 'back',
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
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.168, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.168, -0.707],
                            [0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.02, -0.55],
                        to: [-0.3, -0.62],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the small flap on the left over to the right.',
                he: 'העבירו את הדש הקטן משמאל אל צד ימין.',
            },
            tip: {
                en: 'like a page of a book',
                he: 'כמו דף בספר',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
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
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.2, -0.55],
                        to: [0.22, -0.55],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'A big flap is waiting on the left. Lift it, open it, and press it flat in the same way.',
                he: 'משמאל מחכה דש גדול. הרימו אותו, פתחו אותו והשטיחו באותו אופן.',
            },
            tip: {
                en: 'the third squash fold',
                he: 'קיפול המעיכה השלישי',
            },
            diagram: {
                scale: 221,
                origin: [177, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [0, -1],
                        ],
                        face: 'back',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.168, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [-0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.168, -0.707],
                            [-0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, -0.55],
                        to: [0.3, -0.62],
                        bend: 0.25,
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
                en: 'only one big flap is left',
                he: 'נשאר רק דש גדול אחד',
            },
            diagram: {
                scale: 221,
                origin: [177, 53],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the small flap on the left over to the right.',
                he: 'העבירו את הדש הקטן משמאל אל צד ימין.',
            },
            tip: {
                en: 'like a page of a book',
                he: 'כמו דף בספר',
            },
            diagram: {
                scale: 221,
                origin: [223, 40],
                shapes: [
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
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.2, -0.55],
                        to: [0.22, -0.55],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the last big flap on the left, open it, and press it flat.',
                he: 'הרימו את הדש הגדול האחרון משמאל, פתחו אותו והשטיחו.',
            },
            tip: {
                en: 'the last squash fold',
                he: 'קיפול המעיכה האחרון',
            },
            diagram: {
                scale: 221,
                origin: [199, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.168, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [-0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.168, -0.707],
                            [-0.12, -0.657],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, -0.55],
                        to: [0.3, -0.62],
                        bend: 0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Now there are four flaps on each side. Fold both lower edges of the front flaps to the middle line, press, and open them.',
                he: 'עכשיו יש ארבעה דשים בכל צד. קפלו את שתי הצלעות התחתונות של הדשים הקדמיים אל קו האמצע, הדקו ופתחו.',
            },
            tip: {
                en: 'only guide lines',
                he: 'רק קווי עזר',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0, -1], to: [0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.24, -0.75],
                        to: [0.03, -0.68],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -1], to: [-0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.24, -0.75],
                        to: [-0.03, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'In the middle there is an open edge. Lift it up. The sides come in along your creases.',
                he: 'באמצע יש קצה פתוח. הרימו אותו כלפי מעלה. הצדדים נכנסים פנימה לאורך הקווים.',
            },
            tip: {
                en: 'a small petal fold',
                he: 'קיפול עלה כותרת קטן',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.207, -0.5], to: [0.207, -0.5] },
                    { kind: 'mountain', from: [0, -1], to: [0.207, -0.5] },
                    { kind: 'mountain', from: [0, -1], to: [-0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0, -0.66],
                        to: [0, -0.22],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Bring both sides in until they meet in the middle, and press flat.',
                he: 'באמצע הקיפול זה נראה כך. הביאו את שני הצדדים פנימה עד שייפגשו באמצע, והשטיחו.',
            },
            tip: {
                en: 'a small point looks up',
                he: 'קצה קטן מביט למעלה',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                            [0, -1],
                            [0.207, -0.5],
                            [0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.207, -0.5],
                            [0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.3, -0.62],
                        to: [0.06, -0.68],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.3, -0.62],
                        to: [-0.06, -0.68],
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
                scale: 221,
                origin: [200, 53],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line on this side too, press, and open them.',
                he: 'קפלו גם בצד הזה את שתי הצלעות התחתונות אל קו האמצע, הדקו ופתחו.',
            },
            tip: {
                en: 'guide lines again',
                he: 'שוב קווי עזר',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0, -1], to: [0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.24, -0.75],
                        to: [0.03, -0.68],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -1], to: [-0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.24, -0.75],
                        to: [-0.03, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the open edge, bring both sides in, and press flat.',
                he: 'הרימו את הקצה הפתוח, הביאו את שני הצדדים פנימה והשטיחו.',
            },
            tip: {
                en: 'the second petal fold',
                he: 'קיפול עלה הכותרת השני',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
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
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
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
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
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
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                            [0, -1],
                            [0.207, -0.5],
                            [0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.207, -0.5],
                            [0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.3, -0.62],
                        to: [0.06, -0.68],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.3, -0.62],
                        to: [-0.06, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn two flaps in front from right to left. At the back, turn two flaps the other way.',
                he: 'מלפנים, העבירו שני דשים מימין לשמאל. מאחור, העבירו שני דשים לכיוון השני.',
            },
            tip: {
                en: 'four flaps on each side again',
                he: 'שוב ארבעה דשים בכל צד',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                        from: [0.16, -0.62],
                        to: [-0.2, -0.62],
                        bend: 0.35,
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.24, -0.36],
                        to: [0.26, -0.36],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line, press, and open them.',
                he: 'קפלו את שתי הצלעות התחתונות אל קו האמצע, הדקו ופתחו.',
            },
            tip: {
                en: 'the third side',
                he: 'הצד השלישי',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0, -1], to: [0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.24, -0.75],
                        to: [0.03, -0.68],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -1], to: [-0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.24, -0.75],
                        to: [-0.03, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the open edge, bring both sides in, and press flat.',
                he: 'הרימו את הקצה הפתוח, הביאו את שני הצדדים פנימה והשטיחו.',
            },
            tip: {
                en: 'the third petal fold',
                he: 'קיפול עלה הכותרת השלישי',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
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
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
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
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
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
                        face: 'front',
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
                            [0, -1],
                            [0.207, -0.5],
                            [0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.207, -0.5],
                            [0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.3, -0.62],
                        to: [0.06, -0.68],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.3, -0.62],
                        to: [-0.06, -0.68],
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
                en: 'the last side',
                he: 'הצד האחרון',
            },
            diagram: {
                scale: 221,
                origin: [200, 53],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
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
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'front',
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
                    { kind: 'turnOver', at: [0, 0.12] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both lower edges to the middle line, press, and open them.',
                he: 'קפלו את שתי הצלעות התחתונות אל קו האמצע, הדקו ופתחו.',
            },
            tip: {
                en: 'almost there',
                he: 'עוד מעט מסיימים',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -1],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.293, -0.707],
                            [0, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0, -1], to: [0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.24, -0.75],
                        to: [0.03, -0.68],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0, -1], to: [-0.207, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.24, -0.75],
                        to: [-0.03, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the open edge, bring both sides in, and press flat.',
                he: 'הרימו את הקצה הפתוח, הביאו את שני הצדדים פנימה והשטיחו.',
            },
            tip: {
                en: 'the last petal fold',
                he: 'קיפול עלה הכותרת האחרון',
            },
            diagram: {
                scale: 221,
                origin: [200, 40],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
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
                        face: 'front',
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
                            [0, -0.5],
                            [0, -0.293],
                            [-0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [-0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [-0.207, -0.5],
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
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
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
                        face: 'front',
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
                            [0, -0.5],
                            [0, -0.293],
                            [0.207, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.293],
                            [0, -1],
                            [0.207, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.5],
                            [0.207, -0.5],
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
                        face: 'front',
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
                            [0, -1],
                            [0.207, -0.5],
                            [0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.207, -0.5],
                            [0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.207, -0.5],
                            [-0.134, -0.641],
                            [0, -0.381],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.207, -0.5],
                            [0, -0.381],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'arrow',
                        from: [0.3, -0.62],
                        to: [0.06, -0.68],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.3, -0.62],
                        to: [-0.06, -0.68],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The frog base is ready. It has four long points at the bottom, and a small point on each of its four sides.',
                he: 'בסיס הצפרדע מוכן. יש לו ארבעה קצוות ארוכים למטה, וקצה קטן בכל אחד מארבעת הצדדים שלו.',
            },
            tip: {
                en: 'count four flaps on each side',
                he: 'לספור ארבעה דשים בכל צד',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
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
                ],
            },
        },
    ],
};
