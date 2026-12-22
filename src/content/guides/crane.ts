// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { birdBase } from '../basics/birdBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const crane: Guide = {
    id: 'crane',
    name: {
        en: 'Crane',
        he: 'עגור',
    },
    description: {
        en: 'The most famous origami model of all, a symbol of peace and luck.',
        he: 'מודל האוריגמי המפורסם מכולם, סמל לשלום ולמזל.',
    },
    coverAlt: {
        en: 'A folded paper crane with spread wings, a long neck and a pointed tail.',
        he: 'עגור מנייר מקופל עם כנפיים פרושות, צוואר ארוך וזנב מחודד.',
    },
    level: 2,
    sheets: 1,
    minutes: 15,
    tape: 'stripes',
    paperColor: '#D98A87',
    flapColor: '#C57775',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [196, 114],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.159, -0.076],
                    [0.123, 0.291],
                    [0.221, -0.076],
                    [0.159, -0.2],
                    [-0.159, -0.2],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.341, -0.108],
                    [0.211, 0.057],
                    [0.255, 0.061],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [-0.31, 0.243],
                    [-0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0.211, 0.057],
                    [0.255, 0.061],
                    [0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.34],
                    [0.125, -0.371],
                    [0.166, -0.166],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.34],
                    [-0.125, -0.371],
                    [-0.166, -0.166],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.166, -0.166],
                    [-0.141, -0.293],
                    [0.141, -0.293],
                    [0.166, -0.166],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0, -0.235],
                    [0.166, -0.166],
                    [0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0, -0.235],
                    [-0.166, -0.166],
                    [-0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.244, -0.293],
                    [-0.215, -0.569],
                    [0.136, -0.293],
                    [0.159, -0.2],
                    [-0.159, -0.2],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        ...stepsOfBase(birdBase),
        {
            instruction: {
                en: 'Make the lower part narrow: fold both lower edges of the front layer to the middle line.',
                he: 'הצרו את החלק התחתון: קפלו את שתי הצלעות התחתונות של השכבה הקדמית אל קו האמצע.',
            },
            tip: {
                en: 'leave a tiny gap',
                he: 'להשאיר רווח קטנטן',
            },
            diagram: {
                scale: 158,
                origin: [200, 100],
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
                    { kind: 'valley', from: [-0.01, -1.049], to: [0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [0.265, -0.325],
                        to: [0.013, -0.275],
                        bend: -0.3,
                    },
                    { kind: 'valley', from: [0.01, -1.049], to: [-0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [-0.265, -0.325],
                        to: [-0.013, -0.275],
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
                scale: 158,
                origin: [200, 115],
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
                            [0, 0],
                            [0.293, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, 0.414],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [0.19, -0.045],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, -0.235],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [-0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.56] },
                ],
            },
        },
        {
            instruction: {
                en: 'Make this side narrow in the same way: fold both lower edges to the middle line.',
                he: 'הצרו באותו אופן גם את הצד הזה: קפלו את שתי הצלעות התחתונות אל קו האמצע.',
            },
            tip: {
                en: 'both sides match',
                he: 'שני הצדדים זהים',
            },
            diagram: {
                scale: 158,
                origin: [200, 100],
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
                    { kind: 'valley', from: [-0.01, -1.049], to: [0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [0.265, -0.325],
                        to: [0.013, -0.275],
                        bend: -0.3,
                    },
                    { kind: 'valley', from: [0.01, -1.049], to: [-0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [-0.265, -0.325],
                        to: [-0.013, -0.275],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Two thin points are at the bottom. Push the right one up and out between its layers. This is the neck.',
                he: 'למטה יש שני קצוות דקים. דחפו את הימני החוצה ולמעלה, בין השכבות שלו. זה הצוואר.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 158,
                origin: [191, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, 0.414],
                            [0.19, -0.045],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, -0.235],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [-0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.049, -0.328],
                        to: [0.174, -0.383],
                    },
                    {
                        kind: 'arrow',
                        from: [0.04, -0.923],
                        to: [0.309, 0.156],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the left point up in the same way. This is the tail.',
                he: 'דחפו באותו אופן את הקצה השמאלי. זה הזנב.',
            },
            tip: {
                en: 'as high as the neck',
                he: 'באותו גובה כמו הצוואר',
            },
            diagram: {
                scale: 158,
                origin: [200, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.31, 0.243],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, 0.414],
                            [0.19, -0.045],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, -0.235],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [-0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.049, -0.328],
                        to: [-0.174, -0.383],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.04, -0.923],
                        to: [-0.309, 0.156],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the tip of the neck down to make the head.',
                he: 'דחפו את קצה הצוואר כלפי מטה כדי ליצור ראש.',
            },
            tip: {
                en: 'just a small one',
                he: 'ממש קטן',
            },
            diagram: {
                scale: 260,
                origin: [189, 156],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.31, 0.243],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, 0.414],
                            [0.19, -0.045],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, -0.235],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.162, 0.053],
                        to: [0.305, 0.066],
                    },
                    {
                        kind: 'arrow',
                        from: [0.301, 0.221],
                        to: [0.328, -0.088],
                        bend: 0.5,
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
                en: 'as low as it goes',
                he: 'הכי נמוך שאפשר',
            },
            diagram: {
                scale: 215,
                origin: [197, 115],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.341, -0.108],
                            [0.211, 0.057],
                            [0.255, 0.061],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.211, 0.057],
                            [0.255, 0.061],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, 0.414],
                            [0.19, -0.045],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, -0.235],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.209, -0.2], to: [0.209, -0.2] },
                    {
                        kind: 'arrow',
                        from: [0, 0.337],
                        to: [0, -0.737],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the back wing down behind, in the same way.',
                he: 'קפלו באותו אופן את הכנף האחורית כלפי מטה, לאחור.',
            },
            tip: {
                en: 'this one goes behind',
                he: 'הפעם לאחור',
            },
            diagram: {
                scale: 201,
                origin: [197, 110],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, 0.414],
                            [0.19, -0.045],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.341, -0.108],
                            [0.211, 0.057],
                            [0.255, 0.061],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.211, 0.057],
                            [0.255, 0.061],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.166, -0.166],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                            [0.166, -0.166],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.355],
                            [0, -0.814],
                            [0.19, -0.355],
                            [0.159, -0.2],
                            [-0.159, -0.2],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.209, -0.2],
                        to: [0.209, -0.2],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.023, 0.313],
                        to: [0.023, -0.713],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the wings gently apart so the back puffs up a little.',
                he: 'משכו בעדינות את הכנפיים לצדדים, כך שהגב יתנפח מעט.',
            },
            tip: {
                en: 'make a wish',
                he: 'להביע משאלה',
            },
            diagram: {
                scale: 260,
                origin: [196, 114],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.159, -0.076],
                            [0.123, 0.291],
                            [0.221, -0.076],
                            [0.159, -0.2],
                            [-0.159, -0.2],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.341, -0.108],
                            [0.211, 0.057],
                            [0.255, 0.061],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.211, 0.057],
                            [0.255, 0.061],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.166, -0.166],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                            [0.166, -0.166],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.244, -0.293],
                            [-0.215, -0.569],
                            [0.136, -0.293],
                            [0.159, -0.2],
                            [-0.159, -0.2],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
