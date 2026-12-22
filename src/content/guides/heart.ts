// Made by scripts/guides/build.mjs from models/heart.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const heart: Guide = {
    id: 'heart',
    name: {
        en: 'Heart',
        he: 'לב',
    },
    description: {
        en: 'A flat heart to give to someone you love.',
        he: 'לב שטוח לתת למישהו שאוהבים.',
    },
    coverAlt: {
        en: 'A folded paper heart.',
        he: 'לב מנייר מקופל.',
    },
    level: 1,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#E07A84',
    flapColor: '#D2606C',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
    ],
    cover: {
        scale: 248,
        origin: [200, 212],
        shapes: [
            { kind: 'poly', points: [[0.5, 0.5], [0.625, 0.375], [0, -0.25], [-0.625, 0.375], [-0.5, 0.5]], face: 'back' },
            { kind: 'poly', points: [[0, 0], [0.5, 0.5], [-0.5, 0.5]], face: 'front' },
            { kind: 'poly', points: [[0.375, 0.125], [0, 0.5], [-0.375, 0.125], [0, -0.25]], face: 'flap' },
            { kind: 'poly', points: [[0.625, 0.375], [0.25, 0.75], [0, 0.5], [0, -0.25]], face: 'front' },
            { kind: 'poly', points: [[0, -0.25], [0, 0.5], [-0.25, 0.75], [-0.625, 0.375]], face: 'front' },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it in half both ways, and open it each time.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו לחצי בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'this marks the center',
                he: 'כך מסמנים את המרכז',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [0, -1.05], to: [0, 1.05] },
                    { kind: 'arrow', from: [-0.6, -0.15], to: [0.6, -0.15], bend: -0.3 },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrow', from: [0.15, -0.6], to: [0.15, 0.6], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner down to the center.',
                he: 'קפלו את הפינה העליונה כלפי מטה, אל המרכז.',
            },
            tip: {
                en: 'where the lines cross',
                he: 'איפה שהקווים נפגשים',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'crease', from: [0, 0.96], to: [0, -0.96] },
                    { kind: 'crease', from: [-0.96, 0], to: [0.96, 0] },
                    { kind: 'valley', from: [-0.55, 0.5], to: [0.55, 0.5] },
                    { kind: 'arrow', from: [0.016, 0.94], to: [0.016, 0.06], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corner up to the top edge.',
                he: 'קפלו את הפינה התחתונה כלפי מעלה, אל הקצה העליון.',
            },
            tip: {
                en: 'the colored side shows',
                he: 'הצד הצבעוני נראה',
            },
            diagram: {
                scale: 165,
                origin: [200, 109],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [1, 0], [0, -1], [-1, 0], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0, 0], [0.5, 0.5], [-0.5, 0.5]], face: 'front' },
                    { kind: 'crease', from: [-0.96, 0], to: [0.96, 0] },
                    { kind: 'crease', from: [0, -0.96], to: [0, 0.46] },
                    { kind: 'valley', from: [-0.8, -0.25], to: [0.8, -0.25] },
                    { kind: 'arrow', from: [0.016, -0.91], to: [0.016, 0.41], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the right half of the bottom edge up, so it lies along the middle line.',
                he: 'קפלו את החצי הימני של הקצה התחתון כלפי מעלה, כך שישכב לאורך קו האמצע.',
            },
            tip: {
                en: 'a point at the bottom',
                he: 'חוד בתחתית',
            },
            diagram: {
                scale: 165,
                origin: [200, 182],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [1, 0], [0.75, -0.25], [-0.75, -0.25], [-1, 0], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0, 0], [0.5, 0.5], [-0.5, 0.5]], face: 'front' },
                    { kind: 'poly', points: [[0.75, -0.25], [0, 0.5], [-0.75, -0.25]], face: 'flap' },
                    { kind: 'crease', from: [-0.96, 0], to: [-0.54, 0] },
                    { kind: 'crease', from: [0.54, 0], to: [0.96, 0] },
                    { kind: 'crease', from: [0, -0.21], to: [0, 0.46] },
                    { kind: 'valley', from: [-0.035, -0.285], to: [0.66, 0.41] },
                    { kind: 'arrow', from: [0.927, -0.006], to: [0.244, 0.677], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left half up in the same way.',
                he: 'קפלו באותו אופן את החצי השמאלי כלפי מעלה.',
            },
            tip: {
                en: 'the two flaps make the heart',
                he: 'שני הדשים יוצרים את הלב',
            },
            diagram: {
                scale: 165,
                origin: [231, 188],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [0.625, 0.375], [0, -0.25], [-0.75, -0.25], [-1, 0], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0, 0], [0.5, 0.5], [-0.5, 0.5]], face: 'front' },
                    { kind: 'poly', points: [[0.375, 0.125], [0, 0.5], [-0.75, -0.25], [0, -0.25]], face: 'flap' },
                    { kind: 'poly', points: [[0.625, 0.375], [0.25, 0.75], [0, 0.5], [0, -0.25]], face: 'front' },
                    { kind: 'crease', from: [-0.96, 0], to: [-0.54, 0] },
                    { kind: 'crease', from: [0.25, 0.04], to: [0.25, 0.71] },
                    { kind: 'valley', from: [0.035, -0.285], to: [-0.66, 0.41] },
                    { kind: 'arrow', from: [-0.722, -0.211], to: [-0.039, 0.472], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Your heart is ready.',
                he: 'הלב מוכן.',
            },
            tip: {
                en: 'write a note on the back',
                he: 'כתבו הודעה מאחור',
            },
            diagram: {
                scale: 248,
                origin: [200, 212],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.5], [0.625, 0.375], [0, -0.25], [-0.625, 0.375], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[0, 0], [0.5, 0.5], [-0.5, 0.5]], face: 'front' },
                    { kind: 'poly', points: [[0.375, 0.125], [0, 0.5], [-0.375, 0.125], [0, -0.25]], face: 'flap' },
                    { kind: 'poly', points: [[0.625, 0.375], [0.25, 0.75], [0, 0.5], [0, -0.25]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.25], [0, 0.5], [-0.25, 0.75], [-0.625, 0.375]], face: 'front' },
                ],
            },
        },
    ],
};
