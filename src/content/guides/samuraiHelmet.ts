// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const samuraiHelmet: Guide = {
    id: 'samurai-helmet',
    name: {
        en: 'Samurai Helmet',
        he: 'קסדת סמוראי',
    },
    description: {
        en: 'A horned helmet. Use a big sheet and you can wear it.',
        he: 'קסדה עם קרניים. עם דף גדול אפשר גם לחבוש אותה.',
    },
    coverAlt: {
        en: 'A folded paper samurai helmet with two horns and a band along the bottom.',
        he: 'קסדת סמוראי מנייר מקופל, עם שתי קרניים ופס לאורך התחתית.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'bands',
    paperColor: '#91A4C1',
    flapColor: '#748BB3',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 85],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.5, -0.5],
                    [0, 0],
                    [-0.5, -0.5],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.5, -0.5],
                    [0, -0.5],
                    [0, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.5, -0.5],
                    [0, 0],
                    [0, -0.5],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.5],
                    [-0.159, -0.159],
                    [-0.5, -0.5],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.5, -0.5],
                    [0.159, -0.159],
                    [0, -0.5],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.159, -0.159],
                    [-0.383, -0.179],
                    [0, -0.5],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.383, -0.179],
                    [0.159, -0.159],
                    [0, -0.5],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.24],
                    [0.26, -0.5],
                    [-0.26, -0.5],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [0.38, -0.38],
                    [0.5, -0.5],
                    [-0.5, -0.5],
                    [-0.38, -0.38],
                ],
                face: 'backShade',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the top corner down to the bottom corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה העליונה אל הפינה התחתונה.',
            },
            tip: {
                en: 'corner to corner!',
                he: 'פינה לפינה!',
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
                        from: [0, 0.88],
                        to: [0, -0.88],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right corners down to the bottom corner.',
                he: 'קפלו את הפינה השמאלית ואת הפינה הימנית אל הפינה התחתונה.',
            },
            tip: {
                en: 'now it is a diamond',
                he: 'עכשיו זה מעוין',
            },
            diagram: {
                scale: 174,
                origin: [200, 66],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [1, 0],
                            [-1, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [0.035, 0.035],
                        to: [-0.535, -0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.91, -0.03],
                        to: [-0.03, -0.91],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.035],
                        to: [0.535, -0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [0.91, -0.03],
                        to: [0.03, -0.91],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two loose tips up to the top corner.',
                he: 'קפלו את שני הקצוות החופשיים אל הפינה העליונה.',
            },
            tip: {
                en: 'only the two flaps',
                he: 'רק שני הדשים',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [0, -1],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.55, -0.5], to: [0.05, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.03, -0.94],
                        to: [-0.03, -0.06],
                        bend: -0.3,
                    },
                    { kind: 'valley', from: [-0.05, -0.5], to: [0.55, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.03, -0.94],
                        to: [0.03, -0.06],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both tips outward so they stick out at the sides.',
                he: 'קפלו את שני הקצוות החוצה, כך שיבלטו בצדדים.',
            },
            tip: {
                en: 'these are the horns',
                he: 'אלה הקרניים',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.021, -0.545],
                        to: [-0.18, -0.114],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.01, -0.04],
                        to: [-0.347, -0.197],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.021, -0.545],
                        to: [0.18, -0.114],
                    },
                    {
                        kind: 'arrow',
                        from: [0.01, -0.04],
                        to: [0.347, -0.197],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corner up, the front layer only. Stop a little below the middle.',
                he: 'קפלו את הפינה התחתונה כלפי מעלה, רק את השכבה הקדמית. עצרו מעט מתחת לאמצע.',
            },
            tip: {
                en: 'one layer only',
                he: 'רק שכבה אחת',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [0, -0.5],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.159, -0.159],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.159, -0.159],
                            [-0.383, -0.179],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.383, -0.179],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.43, -0.62], to: [0.43, -0.62] },
                    {
                        kind: 'arrow',
                        from: [0, -0.954],
                        to: [0, -0.286],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the same part up again along the middle to make the band.',
                he: 'קפלו שוב את אותו חלק כלפי מעלה, לאורך האמצע, כדי ליצור את הפס.',
            },
            tip: {
                en: 'press it flat',
                he: 'להדק היטב',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, -1],
                            [-0.5, -0.5],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.38, -0.62],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                            [-0.38, -0.62],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [0, -0.5],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.159, -0.159],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.159, -0.159],
                            [-0.383, -0.179],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.383, -0.179],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.24],
                            [0.38, -0.62],
                            [-0.38, -0.62],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'valley', from: [-0.55, -0.5], to: [0.55, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.28, -0.57],
                        to: [0.28, -0.32],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the last corner up behind.',
                he: 'קפלו את הפינה האחרונה כלפי מעלה, לאחור.',
            },
            tip: {
                en: 'this one goes behind',
                he: 'הפעם לאחור',
            },
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, -1],
                            [-0.5, -0.5],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [0, -0.5],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.159, -0.159],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.159, -0.159],
                            [-0.383, -0.179],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.383, -0.179],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.24],
                            [0.26, -0.5],
                            [-0.26, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.38, -0.38],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                            [-0.38, -0.38],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'mountain', from: [-0.55, -0.5], to: [0.55, -0.5] },
                    {
                        kind: 'arrowBehind',
                        from: [0, -0.94],
                        to: [0, -0.06],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the helmet from below. It is ready!',
                he: 'פתחו את הקסדה מלמטה. היא מוכנה!',
            },
            tip: {
                en: 'try it on a doll',
                he: 'נסו על בובה',
            },
            diagram: {
                scale: 260,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [0, -0.5],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.5],
                            [-0.159, -0.159],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.159, -0.159],
                            [-0.383, -0.179],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.383, -0.179],
                            [0.159, -0.159],
                            [0, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.24],
                            [0.26, -0.5],
                            [-0.26, -0.5],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.38, -0.38],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                            [-0.38, -0.38],
                        ],
                        face: 'backShade',
                    },
                ],
            },
        },
    ],
};
