import { Informations } from "./informations";

export function scrollTriggerVar(refName) {
    return {
        trigger: refName,
        start: 'top 60%',
        toggleActions: 'play none none none',
    }
}
export function toDefault(refName, top = 60, delay = 0, duration = 3) {
    return {
        x: 0,
        y: 0,
        opacity: 1,
        duration: duration,
        delay: delay,
        scrollTrigger: {
            trigger: refName,
            start: 'top '+top+'%',
            toggleActions: "play none none none",
        }
    }
}
export function toVisible(refName, top = 60, delay = 0, duration = 3) {
    return {
        opacity: 1,
        duration: duration,
        delay: delay,
        scrollTrigger: {
            trigger: refName,
            start: 'top '+top+'%',
            toggleActions: "play none none none",
        }
    }
}

export function getFirstFamily(guestOf) {
    const obj = guestOf === 1 ? 'Groom' : 'Bride';
    return Informations[obj];
}
export function getSecondFamily(guestOf) {
    const obj = guestOf === 1 ? 'Bride' : 'Groom';
    return Informations[obj];
}

export function getFirst(guestOf, key) {
    const obj = guestOf === 1 ? 'Groom' : 'Bride';
    return Informations[obj][key];
}

export function getSecond(guestOf, key) {
    const obj = guestOf === 1 ? 'Bride' : 'Groom';
    return Informations[obj][key];
}

export function hashString(str) {
    let hash = 0;

    for (let i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i)) | 0;
    }

    return (hash >>> 0) % 4;
}

export const getCountdown = (targetDate) => {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();

    let distance = target - now;

    if (distance <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            expired: true
        };
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    distance %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(distance / (1000 * 60 * 60));
    distance %= 1000 * 60 * 60;

    const minutes = Math.floor(distance / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    return {
        days,
        hours,
        minutes,
        seconds,
        expired: false
    };
};