// Made by scripts/guides/build.mjs from models/whale.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { kiteBase } from '../basics/kiteBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const whale: Guide = {
    id: 'whale',
    name: {
        en: 'Whale',
        he: 'לווייתן',
    },
    description: {
        en: 'A chubby whale with its tail up, made from the kite base.',
        he: 'לווייתן שמנמן עם זנב מורם, מבסיס העפיפון.',
    },
    coverAlt: {
        en: 'A folded paper whale with a round back and its tail pointing up.',
        he: 'לווייתן מנייר מקופל עם גב מעוגל וזנב שפונה למעלה.',
    },
    level: 1,
    sheets: 1,
    minutes: 4,
    tape: 'stripes',
    paperColor: '#7E9FC4',
    flapColor: '#6789B3',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 260,
        origin: [175, 226],
        shapes: [
            { kind: 'poly', points: [[-0.414, 0.586], [-0.414, 0], [0.42, 0], [0.603, 0.165]], face: 'front' },
            { kind: 'poly', points: [[0.172, 0], [-0.414, 0.586], [-0.414, 0]], face: 'flap' },
            { kind: 'poly', points: [[0.481, 0.577], [0.42, 0], [0.603, 0.165]], face: 'flap' },
            { kind: 'eye', at: [-0.28, 0.15] },
        ],
    },
    steps: [
        ...stepsOfBase(kiteBase),
        {
            instruction: {
                en: 'Fold the top corner down, along the line between the two side corners.',
                he: 'קפלו את הפינה העליונה כלפי מטה, לאורך הקו שבין שתי הפינות הצדדיות.',
            },
            tip: {
                en: 'this is the head',
                he: 'זה הראש',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.586, 0.414], [0, -1], [-0.586, 0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.414], [-0.586, 0.414]], face: 'front' },
                    { kind: 'poly', points: [[0.586, 0.414], [0, 0.414], [0, -1]], face: 'front' },
                    { kind: 'valley', from: [-0.636, 0.414], to: [0.636, 0.414] },
                    { kind: 'arrow', from: [0.025, 0.93], to: [0.025, -0.101], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the model in half along the middle line, with the left half going behind.',
                he: 'קפלו את הדגם לחצי לאורך קו האמצע, כשהחצי השמאלי הולך לאחור.',
            },
            tip: {
                en: 'the flaps stay outside',
                he: 'הדשים נשארים בחוץ',
            },
            diagram: {
                scale: 118,
                origin: [200, 115],
                shapes: [
                    { kind: 'poly', points: [[0.586, 0.414], [0, -1], [-0.586, 0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.414], [-0.586, 0.414]], face: 'front' },
                    { kind: 'poly', points: [[0.586, 0.414], [0, 0.414], [0, -1]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.172], [0.586, 0.414], [-0.586, 0.414]], face: 'flap' },
                    { kind: 'mountain', from: [0, -1.05], to: [0, 0.464] },
                    { kind: 'arrowBehind', from: [-0.42, 0.2], to: [0.42, 0.2], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the whale so the long point is on the right. Fold the point up to make the tail.',
                he: 'סובבו את הלווייתן כך שהקצה הארוך יהיה מימין. קפלו את הקצה כלפי מעלה כדי ליצור את הזנב.',
            },
            tip: {
                en: 'up and a bit back',
                he: 'למעלה וקצת אחורה',
            },
            diagram: {
                scale: 246,
                origin: [128, 218],
                shapes: [
                    { kind: 'poly', points: [[-0.414, 0.586], [-0.414, 0], [1, 0]], face: 'front' },
                    { kind: 'poly', points: [[0.172, 0], [-0.414, 0.586], [-0.414, 0]], face: 'flap' },
                    { kind: 'valley', from: [0.383, -0.033], to: [0.64, 0.198] },
                    { kind: 'arrow', from: [0.941, 0.01], to: [0.484, 0.517], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw an eye near the front. Your whale is ready.',
                he: 'ציירו עין ליד החלק הקדמי. הלווייתן מוכן.',
            },
            tip: {
                en: 'add a water spout!',
                he: 'אפשר להוסיף סילון מים!',
            },
            diagram: {
                scale: 260,
                origin: [175, 226],
                shapes: [
                    { kind: 'poly', points: [[-0.414, 0.586], [-0.414, 0], [0.42, 0], [0.603, 0.165]], face: 'front' },
                    { kind: 'poly', points: [[0.172, 0], [-0.414, 0.586], [-0.414, 0]], face: 'flap' },
                    { kind: 'poly', points: [[0.481, 0.577], [0.42, 0], [0.603, 0.165]], face: 'flap' },
                    { kind: 'eye', at: [-0.28, 0.15] },
                ],
            },
        },
    ],
};
