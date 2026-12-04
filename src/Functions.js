export function higherThan(num) {
    return (value) => value > num;
}

export function hasSubstring(substr) {
    return (value) => value.includes(substr);
}

export function multiply(num) {
    return (value) => num * value;
}
