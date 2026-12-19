// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pictureFrame: Guide = {
    id: 'picture-frame',
    name: {
        en: 'Picture Frame',
        he: 'מסגרת לתמונה',
    },
    description: {
        en: 'A neat frame for a small photo or drawing.',
        he: 'מסגרת יפה לתמונה או לציור קטן.',
    },
    coverAlt: {
        en: 'A square paper frame with cut-off corners around a white middle.',
        he: 'מסגרת נייר מרובעת עם פינות קטומות סביב מרכז לבן.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'bands',
    paperColor: '#AC99C1',
    flapColor: '#9884B0',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 248,
        origin: [200, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.5, 0.36],
                    [0.5, -0.36],
                    [0.36, -0.5],
                    [-0.36, -0.5],
                    [-0.5, -0.36],
                    [-0.5, 0.36],
                    [-0.36, 0.5],
                    [0.36, 0.5],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.43, 0.43],
                    [0.25, 0.25],
                    [0.25, -0.25],
                    [0.43, -0.43],
                    [0.5, -0.36],
                    [0.5, 0.36],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.25, 0.25],
                    [0.43, 0.43],
                    [0.36, 0.5],
                    [-0.36, 0.5],
                    [-0.43, 0.43],
                    [-0.25, 0.25],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.43, -0.43],
                    [-0.25, -0.25],
                    [-0.25, 0.25],
                    [-0.43, 0.43],
                    [-0.5, 0.36],
                    [-0.5, -0.36],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.43, -0.43],
                    [0.25, -0.25],
                    [-0.25, -0.25],
                    [-0.43, -0.43],
                    [-0.36, -0.5],
                    [0.36, -0.5],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it edge to edge both ways, and open it each time.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו צלע אל צלע בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'this marks the center',
                he: 'כך מסמנים את המרכז',
            },
            baseId: 'blintz-base',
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
                    {
                        kind: 'valley',
                        from: [-0.535, -0.535],
                        to: [0.535, 0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.42, 0.42],
                        to: [0.42, -0.42],
                        bend: 0.25,
                    },
                    {
                        kind: 'valley',
                        from: [-0.535, 0.535],
                        to: [0.535, -0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, 0.42],
                        to: [-0.42, -0.42],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold all four corners to the center.',
                he: 'קפלו את ארבע הפינות אל המרכז.',
            },
            tip: {
                en: 'corners just touch',
                he: 'הפינות רק נוגעות',
            },
            baseId: 'blintz-base',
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
                    {
                        kind: 'crease',
                        from: [0.472, 0.472],
                        to: [-0.472, -0.472],
                    },
                    {
                        kind: 'crease',
                        from: [0.472, -0.472],
                        to: [-0.472, 0.472],
                    },
                    { kind: 'valley', from: [0.52, 0.52], to: [0.52, -0.52] },
                    {
                        kind: 'arrow',
                        from: [0.94, 0],
                        to: [0.07, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.52, 0.52], to: [0.52, 0.52] },
                    {
                        kind: 'arrow',
                        from: [0, 0.94],
                        to: [0, 0.07],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.52, -0.52], to: [-0.52, 0.52] },
                    {
                        kind: 'arrow',
                        from: [-0.94, 0],
                        to: [-0.07, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0.52, -0.52], to: [-0.52, -0.52] },
                    {
                        kind: 'arrow',
                        from: [0, -0.94],
                        to: [0, -0.07],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open all four corners again.',
                he: 'פתחו שוב את ארבע הפינות.',
            },
            tip: {
                en: 'you only need the lines',
                he: 'צריך רק את הקווים',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                            [-0.5, 0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0, 0],
                            [0.5, -0.5],
                        ],
                        face: 'flap',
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
                            [-0.5, -0.5],
                            [0, 0],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    { kind: 'arrow', from: [0.12, 0], to: [0.8, 0], bend: 0.2 },
                    { kind: 'arrow', from: [0, 0.12], to: [0, 0.8], bend: 0.2 },
                    {
                        kind: 'arrow',
                        from: [-0.12, 0],
                        to: [-0.8, 0],
                        bend: 0.2,
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.12],
                        to: [0, -0.8],
                        bend: 0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold each corner in to the middle of the nearest line.',
                he: 'קפלו כל פינה פנימה, אל אמצע הקו הקרוב אליה.',
            },
            tip: {
                en: 'four small triangles',
                he: 'ארבעה משולשים קטנים',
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
                    {
                        kind: 'crease',
                        from: [0.472, 0.472],
                        to: [-0.472, -0.472],
                    },
                    {
                        kind: 'crease',
                        from: [0.472, -0.472],
                        to: [-0.472, 0.472],
                    },
                    { kind: 'crease', from: [0.5, -0.46], to: [0.5, 0.46] },
                    { kind: 'crease', from: [0.46, 0.5], to: [-0.46, 0.5] },
                    { kind: 'crease', from: [-0.5, 0.46], to: [-0.5, -0.46] },
                    { kind: 'crease', from: [-0.46, -0.5], to: [0.46, -0.5] },
                    { kind: 'valley', from: [0.75, 0.3], to: [0.75, -0.3] },
                    {
                        kind: 'arrow',
                        from: [0.97, 0],
                        to: [0.53, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.3, 0.75], to: [0.3, 0.75] },
                    {
                        kind: 'arrow',
                        from: [0, 0.97],
                        to: [0, 0.53],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.75, -0.3], to: [-0.75, 0.3] },
                    {
                        kind: 'arrow',
                        from: [-0.97, 0],
                        to: [-0.53, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0.3, -0.75], to: [-0.3, -0.75] },
                    {
                        kind: 'arrow',
                        from: [0, -0.97],
                        to: [0, -0.53],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold all four sides in along the lines you made.',
                he: 'קפלו את ארבע הצלעות פנימה לאורך הקווים שיצרתם.',
            },
            tip: {
                en: 'now it is a frame',
                he: 'עכשיו זו מסגרת',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.25, 0.75],
                            [0.75, 0.25],
                            [0.75, -0.25],
                            [0.25, -0.75],
                            [-0.25, -0.75],
                            [-0.75, -0.25],
                            [-0.75, 0.25],
                            [-0.25, 0.75],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.75, 0.25],
                            [0.5, 0],
                            [0.75, -0.25],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.5],
                            [0.25, 0.75],
                            [-0.25, 0.75],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.75, -0.25],
                            [-0.5, 0],
                            [-0.75, 0.25],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.25, -0.75],
                            [0, -0.5],
                            [-0.25, -0.75],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0.5, 0.55], to: [0.5, -0.55] },
                    {
                        kind: 'arrow',
                        from: [0.728, 0],
                        to: [0.272, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.55, 0.5], to: [0.55, 0.5] },
                    {
                        kind: 'arrow',
                        from: [0, 0.728],
                        to: [0, 0.272],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.5, -0.55], to: [-0.5, 0.55] },
                    {
                        kind: 'arrow',
                        from: [-0.727, 0],
                        to: [-0.272, 0],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0.55, -0.5], to: [-0.55, -0.5] },
                    {
                        kind: 'arrow',
                        from: [0, -0.727],
                        to: [0, -0.272],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the four corners of the frame behind.',
                he: 'קפלו את ארבע פינות המסגרת לאחור.',
            },
            tip: {
                en: 'this locks the frame',
                he: 'זה נועל את המסגרת',
            },
            diagram: {
                scale: 231,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                            [-0.5, 0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0.25, 0.25],
                            [0.25, -0.25],
                            [0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.25, 0.25],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.25, 0.25],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, -0.5],
                            [-0.25, -0.25],
                            [-0.25, 0.25],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.25, -0.25],
                            [-0.25, -0.25],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [0.535, 0.325],
                        to: [0.325, 0.535],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.492, 0.492],
                        to: [0.368, 0.368],
                        bend: 0.3,
                    },
                    {
                        kind: 'mountain',
                        from: [-0.535, 0.325],
                        to: [-0.325, 0.535],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.492, 0.492],
                        to: [-0.368, 0.368],
                        bend: 0.3,
                    },
                    {
                        kind: 'mountain',
                        from: [-0.535, -0.325],
                        to: [-0.325, -0.535],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.492, -0.492],
                        to: [-0.368, -0.368],
                        bend: 0.3,
                    },
                    {
                        kind: 'mountain',
                        from: [0.535, -0.325],
                        to: [0.325, -0.535],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [0.492, -0.492],
                        to: [0.368, -0.368],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Slide a small picture under the edges.',
                he: 'החליקו תמונה קטנה מתחת לקצוות.',
            },
            tip: {
                en: 'a lovely gift',
                he: 'מתנה נהדרת',
            },
            diagram: {
                scale: 248,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.36],
                            [0.5, -0.36],
                            [0.36, -0.5],
                            [-0.36, -0.5],
                            [-0.5, -0.36],
                            [-0.5, 0.36],
                            [-0.36, 0.5],
                            [0.36, 0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.43, 0.43],
                            [0.25, 0.25],
                            [0.25, -0.25],
                            [0.43, -0.43],
                            [0.5, -0.36],
                            [0.5, 0.36],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.25, 0.25],
                            [0.43, 0.43],
                            [0.36, 0.5],
                            [-0.36, 0.5],
                            [-0.43, 0.43],
                            [-0.25, 0.25],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.43, -0.43],
                            [-0.25, -0.25],
                            [-0.25, 0.25],
                            [-0.43, 0.43],
                            [-0.5, 0.36],
                            [-0.5, -0.36],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.43, -0.43],
                            [0.25, -0.25],
                            [-0.25, -0.25],
                            [-0.43, -0.43],
                            [-0.36, -0.5],
                            [0.36, -0.5],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
