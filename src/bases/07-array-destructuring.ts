const characterNames = ['Kokun', 'Viyita', 'Tranks'];

const [p1] = characterNames;
console.log({p1});

const [,,p3] = characterNames;
console.log({p3});

const returnsArrrayFn = () => {
    return ['ABC', 123];
}

const [letters, numbers] = returnsArrrayFn();
console.log({letters, numbers});
