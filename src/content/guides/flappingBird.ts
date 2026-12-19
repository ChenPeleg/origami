// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { birdBase } from '../basics/birdBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const flappingBird: Guide = {
    id: 'flapping-bird',
    name: {
        en: 'Flapping Bird',
        he: 'ציפור מנופפת',
    },
    description: {
        en: 'Pull the tail and the wings flap. A good step up from the easy models.',
        he: 'מושכים בזנב והכנפיים מנופפות. השלב הבא אחרי המודלים הקלים.',
    },
    coverAlt: {
        en: 'A folded paper bird with raised wings, a pointed tail and a small head.',
        he: 'ציפור מנייר מקופל עם כנפיים מורמות, זנב מחודד וראש קטן.',
    },
    level: 2,
    sheets: 1,
    minutes: 12,
    tape: 'bands',
    paperColor: '#E0AA7D',
    flapColor: '#D09565',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [197, 149],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.385, -0.054],
                    [0.276, 0.059],
                    [0.338, 0.064],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [-0.363, 0.189],
                    [-0.239, -0.423],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [0.276, 0.059],
                    [0.338, 0.064],
                    [0.239, -0.423],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.35],
                    [0.239, -0.423],
                    [0.293, -0.293],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.35],
                    [-0.239, -0.423],
                    [-0.293, -0.293],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [0, -0.293],
                    [0.293, -0.293],
                    [0.239, -0.423],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.35],
                    [0, -0.293],
                    [-0.293, -0.293],
                    [-0.239, -0.423],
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
        ],
    },
    steps: [
        ...stepsOfBase(birdBase),
        {
            instruction: {
                en: 'There are two points at the bottom. Push the right one up and out between its layers. This is the neck.',
                he: 'למטה יש שני קצוות. דחפו את הימני החוצה ולמעלה, בין השכבות שלו. זה הצוואר.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 158,
                origin: [195, 104],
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
                    {
                        kind: 'valley',
                        from: [-0.048, -0.335],
                        to: [0.287, -0.438],
                    },
                    {
                        kind: 'arrow',
                        from: [0.047, -0.926],
                        to: [0.361, 0.101],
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
                en: 'this one you will pull',
                he: 'בו תמשכו אחר כך',
            },
            diagram: {
                scale: 158,
                origin: [200, 104],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.363, 0.189],
                            [0.239, -0.423],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.239, -0.423],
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
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.239, -0.423],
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
                    {
                        kind: 'valley',
                        from: [0.048, -0.335],
                        to: [-0.287, -0.438],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.047, -0.926],
                        to: [-0.361, 0.101],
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
                en: 'the beak points forward',
                he: 'המקור פונה קדימה',
            },
            diagram: {
                scale: 260,
                origin: [193, 149],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.363, 0.189],
                            [-0.239, -0.423],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.363, 0.189],
                            [0.239, -0.423],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.239, -0.423],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.239, -0.423],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.239, -0.423],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [-0.293, -0.293],
                            [-0.239, -0.423],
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
                    {
                        kind: 'valley',
                        from: [0.226, 0.054],
                        to: [0.388, 0.069],
                    },
                    {
                        kind: 'arrow',
                        from: [0.357, 0.174],
                        to: [0.375, -0.04],
                        bend: 0.5,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Curve the wings outward. Hold the chest and gently pull the tail: the bird flaps!',
                he: 'עקלו את הכנפיים החוצה. החזיקו בחזה ומשכו בעדינות בזנב: הציפור מנופפת!',
            },
            tip: {
                en: 'pull gently',
                he: 'למשוך בעדינות',
            },
            diagram: {
                scale: 260,
                origin: [197, 149],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.385, -0.054],
                            [0.276, 0.059],
                            [0.338, 0.064],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [-0.363, 0.189],
                            [-0.239, -0.423],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0.276, 0.059],
                            [0.338, 0.064],
                            [0.239, -0.423],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [0.239, -0.423],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.35],
                            [-0.239, -0.423],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [0.293, -0.293],
                            [0.239, -0.423],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.35],
                            [0, -0.293],
                            [-0.293, -0.293],
                            [-0.239, -0.423],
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
                ],
            },
        },
    ],
};
