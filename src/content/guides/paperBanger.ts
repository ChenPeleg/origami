// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const paperBanger: Guide = {
    id: 'paper-banger',
    name: {
        en: 'Paper Banger',
        he: 'נפץ נייר',
    },
    description: {
        en: 'Swing it down fast and it goes BANG. A big sheet is the loudest.',
        he: 'מניפים מהר למטה, והוא עושה בום! דף גדול הוא הרועש ביותר.',
    },
    coverAlt: {
        en: 'A folded paper triangle with two long points to hold.',
        he: 'משולש מנייר מקופל עם שני קצוות ארוכים לאחיזה.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'stripes',
    paperColor: '#E6C373',
    flapColor: '#D9B25B',
    requirementKeys: ['ציוד_דף_מלבני', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [140, 29],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.465, -0.465],
                    [0, -0.93],
                    [0, 0],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the sheet sideways, colored side down. Fold the top edge to the bottom edge, then open it again.',
                he: 'הניחו את הדף לרוחב, הצד הצבעוני למטה. קפלו את הקצה העליון אל הקצה התחתון ופתחו שוב.',
            },
            tip: {
                en: 'just a guide line',
                he: 'רק קו עזר',
            },
            diagram: {
                scale: 177,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.93, -0.62],
                            [0.93, -0.62],
                            [0.93, 0.62],
                            [-0.93, 0.62],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.98, 0], to: [0.98, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.564],
                        to: [0, -0.564],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold all four corners in to the middle line.',
                he: 'קפלו את ארבע הפינות פנימה אל קו האמצע.',
            },
            tip: {
                en: 'a point at each end',
                he: 'קצה מחודד בכל צד',
            },
            diagram: {
                scale: 177,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.93, -0.62],
                            [0.93, -0.62],
                            [0.93, 0.62],
                            [-0.93, 0.62],
                        ],
                        face: 'back',
                    },
                    { kind: 'crease', from: [-0.89, 0], to: [0.89, 0] },
                    {
                        kind: 'valley',
                        from: [-0.965, -0.035],
                        to: [-0.275, 0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.893, 0.583],
                        to: [-0.347, 0.037],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.965, -0.035],
                        to: [0.275, 0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [0.893, 0.583],
                        to: [0.347, 0.037],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.965, 0.035],
                        to: [-0.275, -0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.893, -0.583],
                        to: [-0.347, -0.037],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.965, 0.035],
                        to: [0.275, -0.655],
                    },
                    {
                        kind: 'arrow',
                        from: [0.893, -0.583],
                        to: [0.347, -0.037],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top half down along the middle line.',
                he: 'קפלו את החצי העליון כלפי מטה לאורך קו האמצע.',
            },
            tip: {
                en: 'corners go inside',
                he: 'הפינות נשארות בפנים',
            },
            diagram: {
                scale: 177,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.31, -0.62],
                            [0.31, -0.62],
                            [0.93, 0],
                            [0.31, 0.62],
                            [-0.31, 0.62],
                            [-0.93, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.31, 0.62],
                            [-0.31, 0],
                            [-0.93, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.93, 0],
                            [0.31, 0],
                            [0.31, 0.62],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.31, 0],
                            [-0.31, -0.62],
                            [-0.93, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.31, -0.62],
                            [0.31, 0],
                            [0.93, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.98, 0], to: [0.98, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.564],
                        to: [0, -0.564],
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
                scale: 177,
                origin: [200, 95],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.93, 0],
                            [0.31, -0.62],
                            [-0.31, -0.62],
                            [-0.93, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, 0.05], to: [0, -0.67] },
                    {
                        kind: 'arrow',
                        from: [-0.6, -0.2],
                        to: [0.6, -0.2],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both long points down so their top edges lie along the middle line.',
                he: 'קפלו את שני הקצוות הארוכים כלפי מטה, כך שהצלעות העליונות שלהם יונחו לאורך קו האמצע.',
            },
            tip: {
                en: 'two points together',
                he: 'שני קצוות זה ליד זה',
            },
            diagram: {
                scale: 177,
                origin: [200, 78],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.93, 0],
                            [0.31, -0.62],
                            [-0.31, -0.62],
                            [-0.93, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'crease', from: [0, -0.04], to: [0, -0.58] },
                    { kind: 'valley', from: [0.035, 0.035], to: [-0.5, -0.5] },
                    {
                        kind: 'arrow',
                        from: [-0.846, -0.028],
                        to: [-0.028, -0.846],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.035, 0.035], to: [0.5, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0.846, -0.028],
                        to: [0.028, -0.846],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold it in half, with the left side going behind.',
                he: 'קפלו לחצי, כשהצד השמאלי הולך לאחור.',
            },
            tip: {
                en: 'a mountain fold',
                he: 'זה קיפול הר',
            },
            diagram: {
                scale: 177,
                origin: [200, 68],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.465, -0.465],
                            [0.31, -0.62],
                            [-0.31, -0.62],
                            [-0.465, -0.465],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.93],
                            [-0.465, -0.465],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.465, -0.465],
                            [0, -0.93],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'mountain', from: [0, 0.05], to: [0, -0.98] },
                    {
                        kind: 'arrowBehind',
                        from: [-0.416, -0.458],
                        to: [0.416, -0.458],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pinch the two long points together at the bottom. Swing your arm down hard, and the paper inside snaps open.',
                he: 'החזיקו את שני הקצוות הארוכים יחד בתחתית. הניפו את היד בחוזקה כלפי מטה, והנייר שבפנים ייפתח בבת אחת.',
            },
            tip: {
                en: 'not next to an ear!',
                he: 'לא ליד האוזן!',
            },
            diagram: {
                scale: 260,
                origin: [140, 29],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.465, -0.465],
                            [0, -0.93],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
