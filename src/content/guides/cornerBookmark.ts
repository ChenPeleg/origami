// Made by scripts/guides/build.mjs from models/corner-bookmark.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const cornerBookmark: Guide = {
    id: 'corner-bookmark',
    name: {
        en: 'Corner Bookmark',
        he: 'סימנייה לפינה',
    },
    description: {
        en: 'A little pocket that sits on the corner of a page. Give it a face!',
        he: 'כיס קטן שיושב על פינת הדף. תנו לו פרצוף!',
    },
    coverAlt: {
        en: 'A square paper bookmark with a pocket and a face.',
        he: 'סימנייה מרובעת מנייר עם כיס ופרצוף.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'stripes',
    paperColor: '#A99BD0',
    flapColor: '#9282C2',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 248,
        origin: [200, 274],
        shapes: [
            { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'back' },
            { kind: 'poly', points: [[0.5, 0.5], [0, 1], [0, 0]], face: 'flap' },
            { kind: 'poly', points: [[0, 0], [0, 1], [-0.5, 0.5]], face: 'flap' },
            { kind: 'poly', points: [[0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'backShade' },
            { kind: 'eye', at: [-0.15, 0.64] },
            { kind: 'eye', at: [0.15, 0.64] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold the bottom corner up to the top corner.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו את הפינה התחתונה אל הפינה העליונה.',
            },
            tip: {
                en: 'a triangle, point up',
                he: 'משולש, הקצה למעלה',
            },
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrow', from: [0, -0.88], to: [0, 0.88], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top point of the front layer down to the middle of the bottom edge.',
                he: 'קפלו את הקצה העליון של השכבה הקדמית כלפי מטה, אל אמצע הצלע התחתונה.',
            },
            tip: {
                en: 'this makes a pocket',
                he: 'כך נוצר כיס',
            },
            diagram: {
                scale: 174,
                origin: [200, 237],
                shapes: [
                    { kind: 'poly', points: [[1, 0], [0, 1], [-1, 0]], face: 'front' },
                    { kind: 'valley', from: [-0.55, 0.5], to: [0.55, 0.5] },
                    { kind: 'arrow', from: [0.016, 0.94], to: [0.016, 0.06], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the right corner up to the top point, and tuck it into the pocket, under the front flap.',
                he: 'קפלו את הפינה הימנית כלפי מעלה אל הקצה העליון, והכניסו אותה לכיס, מתחת לדש הקדמי.',
            },
            tip: {
                en: 'slide it in all the way',
                he: 'להחליק עד הסוף',
            },
            diagram: {
                scale: 174,
                origin: [200, 234],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [-1, 0]], face: 'back' },
                    { kind: 'poly', points: [[1, 0], [0.5, 0.5], [-0.5, 0.5], [-1, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'backShade' },
                    { kind: 'valley', from: [-0.035, -0.035], to: [0.535, 0.535] },
                    { kind: 'arrow', from: [0.91, 0.03], to: [0.03, 0.91], bend: 0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left corner up and tuck it into the pocket in the same way.',
                he: 'קפלו באותו אופן את הפינה השמאלית כלפי מעלה, והכניסו אותה לכיס.',
            },
            tip: {
                en: 'now it is a square',
                he: 'עכשיו זה ריבוע',
            },
            diagram: {
                scale: 174,
                origin: [244, 234],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0, 0], [-1, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.5, 0.5], [-0.5, 0.5], [-1, 0], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 1], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'backShade' },
                    { kind: 'valley', from: [0.035, -0.035], to: [-0.535, 0.535] },
                    { kind: 'arrow', from: [-0.91, 0.03], to: [-0.03, 0.91], bend: -0.35 },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw two eyes above the pocket. Slip the pocket over the corner of a page.',
                he: 'ציירו שתי עיניים מעל הכיס. הלבישו את הכיס על פינת הדף.',
            },
            tip: {
                en: 'it keeps your place',
                he: 'הוא שומר על המקום',
            },
            diagram: {
                scale: 248,
                origin: [200, 274],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 1], [0, 0]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0], [0, 1], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 0], [-0.5, 0.5]], face: 'backShade' },
                    { kind: 'eye', at: [-0.15, 0.64] },
                    { kind: 'eye', at: [0.15, 0.64] },
                ],
            },
        },
    ],
};
