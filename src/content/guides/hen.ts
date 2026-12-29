// Made by scripts/guides/build.mjs from models/hen.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { kiteBase } from '../basics/kiteBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const hen: Guide = {
    id: 'hen',
    name: {
        en: 'Hen',
        he: 'תרנגולת',
    },
    description: {
        en: 'A sitting hen from the kite base, shaped with reverse folds.',
        he: 'תרנגולת יושבת מבסיס העפיפון, שמעצבים בקיפולים הפוכים.',
    },
    coverAlt: {
        en: 'A folded paper hen with a short tail and a small head.',
        he: 'תרנגולת מנייר מקופל עם זנב קצר וראש קטן.',
    },
    level: 2,
    sheets: 1,
    minutes: 10,
    tape: 'dots',
    paperColor: '#E79AAE',
    flapColor: '#DC8199',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [211, 265],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.31, 0.791],
                    [0.372, 0.701],
                    [0.351, 0.797],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.355, 0.754],
                    [0.351, 0.797],
                    [0.31, 0.791],
                    [0.282, 0.706],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.083, 0.723],
                    [0.282, 0.706],
                    [0.355, 0.754],
                    [0.219, 0.824],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.342, 0.175],
                    [0.219, 0.824],
                    [0.083, 0.723],
                    [-0.057, 0.057],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.032, 0.707],
                    [0.121, 0.707],
                    [0.342, 0.175],
                    [-0.057, 0.057],
                    [-0.46, 0.46],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.121, 0.707],
                    [-0.293, 0.293],
                    [-0.057, 0.057],
                    [0.342, 0.175],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.37, 0.122],
                    [-0.032, 0.707],
                    [-0.46, 0.46],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        ...stepsOfBase(kiteBase),
        {
            instruction: {
                en: 'Fold the paper in half along the middle, with the left half going behind.',
                he: 'קפלו את הנייר לחצי לאורך האמצע, כשהחצי השמאלי הולך לאחור.',
            },
            tip: {
                en: 'a long thin triangle',
                he: 'משולש ארוך ודק',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [0.586, 0.414],
                            [0, -1],
                            [-0.586, 0.414],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, 0.414],
                            [-0.586, 0.414],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.586, 0.414],
                            [0, 0.414],
                            [0, -1],
                        ],
                        face: 'front',
                    },
                    { kind: 'mountain', from: [0, -1.05], to: [0, 1.05] },
                    {
                        kind: 'arrowBehind',
                        from: [-0.35, -0.2],
                        to: [0.35, -0.2],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper so the long point is at the bottom right. Fold the long point up, press hard, and open it again.',
                he: 'סובבו את הנייר כך שהקצה הארוך יהיה למטה מימין. קפלו את הקצה הארוך כלפי מעלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will be the neck',
                he: 'הקו הזה יהיה הצוואר',
            },
            diagram: {
                scale: 118,
                origin: [200, 167],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0.707],
                            [0.121, 0.707],
                            [0.707, -0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [0.707, -0.707],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.104, 0.042], to: [0.39, 0.19] },
                    {
                        kind: 'arrow',
                        from: [0.639, -0.608],
                        to: [0.162, 0.994],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two layers a little, and push the long point up between them along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו מעט את שתי השכבות, ודחפו את הקצה הארוך כלפי מעלה ביניהן, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 260,
                origin: [218, 226],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [-0.283, 0.283],
                            [-0.142, 0.213],
                            [0.168, -0.124],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.683, 0.684],
                            [-0.055, 0.055],
                            [0.168, -0.124],
                            [-0.142, 0.213],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.546, 0.686],
                            [0.168, -0.124],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.546, 0.686],
                            [-0.055, 0.055],
                            [0.168, -0.124],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.546, 0.686],
                            [0.313, 0.186],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.313, 0.186],
                            [0.546, 0.686],
                            [-0.055, 0.055],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.683, 0.684],
                            [0.09, 0.711],
                            [0.313, 0.186],
                            [-0.055, 0.055],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, 0.711],
                            [-0.283, 0.283],
                            [-0.055, 0.055],
                            [0.313, 0.186],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the wide corner on the left down, press hard, and open it again.',
                he: 'קפלו את הפינה הרחבה משמאל כלפי מטה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will be the tail',
                he: 'הקו הזה יהיה הזנב',
            },
            diagram: {
                scale: 234,
                origin: [243, 287],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.342, 0.175],
                            [0.164, 1.114],
                            [-0.057, 0.057],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0.707],
                            [0.121, 0.707],
                            [0.342, 0.175],
                            [-0.057, 0.057],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [-0.057, 0.057],
                            [0.342, 0.175],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.503, 0.435],
                        to: [0.011, 0.732],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.652, 0.692],
                        to: [-0.355, 0.178],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two layers of the corner, and turn it down over the outside along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו את שתי השכבות של הפינה, והפכו אותה כלפי מטה מעל החלק החיצוני, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an outside reverse fold',
                he: 'קיפול הפוך חיצוני',
            },
            diagram: {
                scale: 234,
                origin: [214, 254],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [0.159, 0.937],
                            [0.33, 0.194],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.159, 0.937],
                            [-0.055, 0.038],
                            [0.33, 0.194],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.446, 0.022],
                            [-0.444, 0.309],
                            [-0.242, 0.66],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [-0.283, 0.196],
                            [-0.142, 0.703],
                            [0.168, 0.26],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.444, 0.309],
                            [-0.055, 0.038],
                            [0.168, 0.26],
                            [-0.142, 0.703],
                            [-0.242, 0.66],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.053, 0.255],
                            [0.09, 0.205],
                            [0.313, -0.05],
                            [-0.055, 0.038],
                            [-0.444, 0.309],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.09, 0.205],
                            [-0.283, 0.196],
                            [-0.055, 0.038],
                            [0.313, -0.05],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.446, 0.022],
                            [-0.053, 0.255],
                            [-0.444, 0.309],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [0.159, 0.937],
                            [0.33, 0.194],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, 0.194],
                            [0.159, 0.937],
                            [-0.055, 0.038],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top of the neck down to the right, press hard, and open it again.',
                he: 'קפלו את החלק העליון של הצוואר ימינה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'the neck will bend here',
                he: 'כאן הצוואר יתכופף',
            },
            diagram: {
                scale: 234,
                origin: [202, 287],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.342, 0.175],
                            [0.164, 1.114],
                            [-0.057, 0.057],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.032, 0.707],
                            [0.121, 0.707],
                            [0.342, 0.175],
                            [-0.057, 0.057],
                            [-0.46, 0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [-0.057, 0.057],
                            [0.342, 0.175],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.37, 0.122],
                            [-0.032, 0.707],
                            [-0.46, 0.46],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.043, 0.693],
                        to: [0.259, 0.854],
                    },
                    {
                        kind: 'arrow',
                        from: [0.163, 1.073],
                        to: [0.441, 0.699],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the neck a little, and push its top down to the right between the layers, along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו מעט את הצוואר, ודחפו את החלק העליון שלו ימינה בין השכבות, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 234,
                origin: [200, 230],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.155],
                            [-0.444, 0.445],
                            [-0.031, 0.584],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [-0.283, 0.283],
                            [0.117, 0.561],
                            [0.33, 0.093],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.444, 0.445],
                            [-0.055, 0.055],
                            [0.33, 0.093],
                            [0.117, 0.561],
                            [-0.031, 0.584],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.08, 0.58],
                            [0.151, 0.607],
                            [0.134, -0.022],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [-0.055, 0.055],
                            [0.134, -0.022],
                            [0.151, 0.607],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.445, 0.629],
                            [0.08, 0.58],
                            [0.151, 0.607],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [0.445, 0.629],
                            [0.151, 0.607],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.196, 0.703],
                            [0.445, 0.629],
                            [0.08, 0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [0.445, 0.629],
                            [0.196, 0.703],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.08, 0.58],
                            [0.196, 0.703],
                            [0.279, 0.289],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.279, 0.289],
                            [0.196, 0.703],
                            [0.08, 0.58],
                            [-0.055, 0.055],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.031, 0.584],
                            [0.117, 0.561],
                            [0.33, 0.093],
                            [-0.055, 0.055],
                            [-0.444, 0.445],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, 0.561],
                            [-0.283, 0.283],
                            [-0.055, 0.055],
                            [0.33, 0.093],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.155],
                            [-0.031, 0.584],
                            [-0.444, 0.445],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the point on the right up, press hard, and open it again.',
                he: 'קפלו את החוד שמימין כלפי מעלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this will be the head',
                he: 'זה יהיה הראש',
            },
            diagram: {
                scale: 234,
                origin: [198, 259],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.083, 0.723],
                            [0.48, 0.688],
                            [0.219, 0.824],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, 0.175],
                            [0.219, 0.824],
                            [0.083, 0.723],
                            [-0.057, 0.057],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.032, 0.707],
                            [0.121, 0.707],
                            [0.342, 0.175],
                            [-0.057, 0.057],
                            [-0.46, 0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [-0.057, 0.057],
                            [0.342, 0.175],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.37, 0.122],
                            [-0.032, 0.707],
                            [-0.46, 0.46],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0.24, 0.678], to: [0.396, 0.781] },
                    {
                        kind: 'arrow',
                        from: [0.461, 0.693],
                        to: [0.34, 0.875],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the point up between the layers along that crease, the same way. Press flat.',
                he: 'דחפו את החוד כלפי מעלה בין השכבות, לאורך אותו קו, באותו אופן. השטיחו.',
            },
            tip: {
                en: 'another inside reverse fold',
                he: 'עוד קיפול הפוך פנימי',
            },
            diagram: {
                scale: 234,
                origin: [205, 244],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.045],
                            [-0.444, 0.309],
                            [-0.031, 0.574],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [-0.283, 0.196],
                            [0.117, 0.597],
                            [0.33, 0.194],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.444, 0.309],
                            [-0.055, 0.038],
                            [0.33, 0.194],
                            [0.117, 0.597],
                            [-0.031, 0.574],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [0.08, 0.605],
                            [0.212, 0.708],
                            [0.33, 0.194],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.605],
                            [-0.055, 0.038],
                            [0.33, 0.194],
                            [0.212, 0.708],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.272, 0.62],
                            [0.08, 0.605],
                            [0.186, 0.722],
                            [0.33, 0.677],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.605],
                            [0.272, 0.62],
                            [0.33, 0.677],
                            [0.186, 0.722],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.272, 0.62],
                            [0.398, 0.762],
                            [0.352, 0.631],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.352, 0.631],
                            [0.398, 0.762],
                            [0.272, 0.62],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.231, 0.626],
                            [0.352, 0.631],
                            [0.272, 0.62],
                            [0.08, 0.604],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.604],
                            [0.272, 0.62],
                            [0.352, 0.631],
                            [0.231, 0.626],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.038],
                            [0.08, 0.605],
                            [0.212, 0.708],
                            [0.33, 0.194],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, 0.194],
                            [0.212, 0.708],
                            [0.08, 0.605],
                            [-0.055, 0.038],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.031, 0.574],
                            [0.117, 0.597],
                            [0.33, 0.194],
                            [-0.055, 0.038],
                            [-0.444, 0.309],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, 0.597],
                            [-0.283, 0.196],
                            [-0.055, 0.038],
                            [0.33, 0.194],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.045],
                            [-0.031, 0.574],
                            [-0.444, 0.309],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the tip of the head down, press hard, and open it again.',
                he: 'קפלו את קצה הראש כלפי מטה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'a small beak',
                he: 'מקור קטן',
            },
            diagram: {
                scale: 234,
                origin: [207, 261],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.355, 0.754],
                            [0.343, 0.895],
                            [0.282, 0.706],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.083, 0.723],
                            [0.282, 0.706],
                            [0.355, 0.754],
                            [0.219, 0.824],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, 0.175],
                            [0.219, 0.824],
                            [0.083, 0.723],
                            [-0.057, 0.057],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.032, 0.707],
                            [0.121, 0.707],
                            [0.342, 0.175],
                            [-0.057, 0.057],
                            [-0.46, 0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [-0.057, 0.057],
                            [0.342, 0.175],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.37, 0.122],
                            [-0.032, 0.707],
                            [-0.46, 0.46],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [0.26, 0.783], to: [0.401, 0.804] },
                    {
                        kind: 'arrow',
                        from: [0.342, 0.883],
                        to: [0.367, 0.712],
                        bend: 0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the tip down between the layers along that crease. Press flat.',
                he: 'דחפו את הקצה כלפי מטה בין השכבות, לאורך אותו קו. השטיחו.',
            },
            tip: {
                en: 'the last reverse fold',
                he: 'הקיפול ההפוך האחרון',
            },
            diagram: {
                scale: 234,
                origin: [207, 232],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.155],
                            [-0.444, 0.445],
                            [-0.031, 0.584],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [-0.283, 0.283],
                            [0.117, 0.561],
                            [0.33, 0.093],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.444, 0.445],
                            [-0.055, 0.055],
                            [0.33, 0.093],
                            [0.117, 0.561],
                            [-0.031, 0.584],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.08, 0.58],
                            [0.212, 0.643],
                            [0.33, 0.093],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [-0.055, 0.055],
                            [0.33, 0.093],
                            [0.212, 0.643],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.272, 0.536],
                            [0.08, 0.58],
                            [0.212, 0.643],
                            [0.343, 0.565],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [0.272, 0.536],
                            [0.343, 0.565],
                            [0.212, 0.643],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.272, 0.536],
                            [0.299, 0.602],
                            [0.319, 0.59],
                            [0.314, 0.549],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.299, 0.602],
                            [0.272, 0.536],
                            [0.314, 0.549],
                            [0.319, 0.59],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.334, 0.622],
                            [0.388, 0.54],
                            [0.299, 0.602],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.299, 0.602],
                            [0.388, 0.54],
                            [0.334, 0.622],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.272, 0.536],
                            [0.299, 0.602],
                            [0.334, 0.622],
                            [0.335, 0.596],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.335, 0.596],
                            [0.334, 0.622],
                            [0.299, 0.602],
                            [0.272, 0.536],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.212, 0.643],
                            [0.343, 0.565],
                            [0.272, 0.536],
                            [0.08, 0.58],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.08, 0.58],
                            [0.272, 0.536],
                            [0.343, 0.565],
                            [0.212, 0.643],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.055, 0.055],
                            [0.08, 0.58],
                            [0.212, 0.643],
                            [0.33, 0.093],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, 0.093],
                            [0.212, 0.643],
                            [0.08, 0.58],
                            [-0.055, 0.055],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.031, 0.584],
                            [0.117, 0.561],
                            [0.33, 0.093],
                            [-0.055, 0.055],
                            [-0.444, 0.445],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.117, 0.561],
                            [-0.283, 0.283],
                            [-0.055, 0.055],
                            [0.33, 0.093],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.357, 0.155],
                            [-0.031, 0.584],
                            [-0.444, 0.445],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Spread the bottom a little, so the hen can sit on the table.',
                he: 'פתחו מעט את התחתית, כדי שהתרנגולת תוכל לשבת על השולחן.',
            },
            tip: {
                en: 'cluck cluck!',
                he: 'קוק קוק!',
            },
            diagram: {
                scale: 260,
                origin: [211, 265],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.31, 0.791],
                            [0.372, 0.701],
                            [0.351, 0.797],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.355, 0.754],
                            [0.351, 0.797],
                            [0.31, 0.791],
                            [0.282, 0.706],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.083, 0.723],
                            [0.282, 0.706],
                            [0.355, 0.754],
                            [0.219, 0.824],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.342, 0.175],
                            [0.219, 0.824],
                            [0.083, 0.723],
                            [-0.057, 0.057],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.032, 0.707],
                            [0.121, 0.707],
                            [0.342, 0.175],
                            [-0.057, 0.057],
                            [-0.46, 0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.121, 0.707],
                            [-0.293, 0.293],
                            [-0.057, 0.057],
                            [0.342, 0.175],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.37, 0.122],
                            [-0.032, 0.707],
                            [-0.46, 0.46],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
