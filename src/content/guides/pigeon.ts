// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pigeon: Guide = {
    id: 'pigeon',
    name: {
        en: 'Pigeon',
        he: 'יונה',
    },
    description: {
        en: 'A flying pigeon with raised wings. Looks great on a string.',
        he: 'יונה מעופפת עם כנפיים מורמות. נהדרת לתלייה על חוט.',
    },
    coverAlt: {
        en: 'A folded paper pigeon with raised wings, a small beak and a pointed tail.',
        he: 'יונה מנייר מקופל עם כנפיים מורמות, מקור קטן וזנב מחודד.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'dots',
    paperColor: '#A0ACC5',
    flapColor: '#8997B2',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 260,
        origin: [235, 225],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.578, -0.132],
                    [-0.612, -0.058],
                    [-0.53, 0],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.612, -0.058],
                    [-0.53, -0.14],
                    [-0.165, -0.14],
                    [-0.165, 0],
                    [-0.53, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.2, -0.14],
                    [0.34, 0],
                    [-0.33, 0],
                    [-0.33, -0.14],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.72],
                    [-0.33, 0.39],
                    [-0.33, -0.14],
                    [0, -0.14],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.33, 0.39],
                    [0.2, -0.14],
                    [-0.33, -0.14],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.165, -0.14],
                    [-0.165, 0.225],
                    [-0.33, 0.39],
                    [-0.33, -0.14],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.53, -0.14],
                    [-0.165, 0.225],
                    [-0.165, -0.14],
                ],
                face: 'backShade',
            },
            { kind: 'eye', at: [-0.46, -0.06] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the right corner to the left corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה הימנית אל הפינה השמאלית.',
            },
            tip: {
                en: 'make a triangle',
                he: 'יוצרים משולש',
            },
            diagram: {
                scale: 118,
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
                    { kind: 'valley', from: [0, -1.05], to: [0, 1.05] },
                    {
                        kind: 'arrow',
                        from: [0.88, 0],
                        to: [-0.88, 0],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left corner to the right, both layers together. Let it stick out past the edge.',
                he: 'קפלו את הפינה השמאלית ימינה, שתי השכבות יחד. השאירו אותה בולטת מעבר לקצה.',
            },
            tip: {
                en: 'this will be the tail',
                he: 'זה יהיה הזנב',
            },
            diagram: {
                scale: 118,
                origin: [244, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [-1, 0],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.33, -0.72], to: [-0.33, 0.72] },
                    {
                        kind: 'arrow',
                        from: [-0.92, 0],
                        to: [0.26, 0],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top layer of that corner back to the left.',
                he: 'קפלו את השכבה העליונה של הפינה בחזרה שמאלה.',
            },
            tip: {
                en: 'this will be the head',
                he: 'זה יהיה הראש',
            },
            diagram: {
                scale: 118,
                origin: [216, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [-0.33, 0.67],
                            [-0.33, -0.67],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, -0.67],
                            [0.34, 0],
                            [-0.33, 0.67],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.165, -0.555],
                        to: [-0.165, 0.555],
                    },
                    {
                        kind: 'arrow',
                        from: [0.279, 0],
                        to: [-0.609, 0],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top half down over the bottom half.',
                he: 'קפלו את החצי העליון על החצי התחתון.',
            },
            tip: {
                en: 'wing onto wing',
                he: 'כנף על כנף',
            },
            diagram: {
                scale: 118,
                origin: [219, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [-0.33, 0.67],
                            [-0.33, -0.67],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.67],
                            [0.34, 0],
                            [-0.33, -0.67],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, -0.67],
                            [-0.165, -0.505],
                            [-0.165, 0.505],
                            [-0.33, 0.67],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.165, -0.505],
                            [-0.67, 0],
                            [-0.165, 0.505],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.72, 0], to: [0.39, 0] },
                    {
                        kind: 'arrow',
                        from: [-0.03, 0.895],
                        to: [-0.03, -0.895],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front wing up.',
                he: 'קפלו את הכנף הקדמית כלפי מעלה.',
            },
            tip: {
                en: 'top layers only',
                he: 'רק השכבות העליונות',
            },
            diagram: {
                scale: 118,
                origin: [219, 126],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.67, 0],
                            [-0.165, -0.505],
                            [-0.165, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, -0.67],
                            [0.34, 0],
                            [-0.33, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, 0],
                            [-0.33, 0],
                            [-0.33, -0.67],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.58, -0.14], to: [0.25, -0.14] },
                    {
                        kind: 'arrow',
                        from: [-0.052, -0.867],
                        to: [-0.052, 0.587],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the back wing up behind in the same way.',
                he: 'קפלו באותו אופן את הכנף האחורית כלפי מעלה, לאחור.',
            },
            tip: {
                en: 'both wings the same',
                he: 'שתי כנפיים זהות',
            },
            diagram: {
                scale: 118,
                origin: [219, 133],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0],
                            [-0.33, -0.67],
                            [0, -1],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.34, 0],
                            [-0.33, -0.67],
                            [-0.33, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, -0.67],
                            [-0.165, -0.505],
                            [-0.165, 0],
                            [-0.33, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.165, -0.505],
                            [-0.67, 0],
                            [-0.165, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.67, 0],
                            [-0.53, -0.14],
                            [-0.165, -0.14],
                            [-0.165, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.2, -0.14],
                            [0.34, 0],
                            [-0.33, 0],
                            [-0.33, -0.14],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.72],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                            [0, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.39],
                            [0.2, -0.14],
                            [-0.33, -0.14],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.165, -0.14],
                            [-0.165, 0.225],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.53, -0.14],
                            [-0.165, 0.225],
                            [-0.165, -0.14],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.58, -0.14],
                        to: [0.25, -0.14],
                    },
                    {
                        kind: 'arrowBehind',
                        from: [-0.03, -0.908],
                        to: [-0.03, 0.628],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the tip of the head down between the layers to make a beak.',
                he: 'דחפו את קצה הראש כלפי מטה, בין השכבות, כדי ליצור מקור.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 260,
                origin: [251, 222],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.67, 0],
                            [-0.53, -0.14],
                            [-0.165, -0.14],
                            [-0.165, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.2, -0.14],
                            [0.34, 0],
                            [-0.33, 0],
                            [-0.33, -0.14],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.72],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                            [0, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.39],
                            [0.2, -0.14],
                            [-0.33, -0.14],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.165, -0.14],
                            [-0.165, 0.225],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.53, -0.14],
                            [-0.165, 0.225],
                            [-0.165, -0.14],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'valley',
                        from: [-0.489, 0.029],
                        to: [-0.653, -0.086],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.69, 0.03],
                        to: [-0.67, -0.17],
                        bend: -0.5,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the wings a little and draw an eye on each side.',
                he: 'פתחו מעט את הכנפיים וציירו עין בכל צד.',
            },
            tip: {
                en: 'coo coo!',
                he: 'גו גו!',
            },
            diagram: {
                scale: 260,
                origin: [235, 225],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.578, -0.132],
                            [-0.612, -0.058],
                            [-0.53, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.612, -0.058],
                            [-0.53, -0.14],
                            [-0.165, -0.14],
                            [-0.165, 0],
                            [-0.53, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.2, -0.14],
                            [0.34, 0],
                            [-0.33, 0],
                            [-0.33, -0.14],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.72],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                            [0, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.39],
                            [0.2, -0.14],
                            [-0.33, -0.14],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.165, -0.14],
                            [-0.165, 0.225],
                            [-0.33, 0.39],
                            [-0.33, -0.14],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.53, -0.14],
                            [-0.165, 0.225],
                            [-0.165, -0.14],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'eye', at: [-0.46, -0.06] },
                ],
            },
        },
    ],
};
