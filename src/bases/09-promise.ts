const myPromise = new Promise<number>((resolve, /*reject*/) => {
    console.log('Promise created');
    setTimeout( () => {
        resolve(1000);
    }, 2000 );

    //reject('Algo salió mal'); 
})

myPromise.then((myMoney) => {
    console.log(`Tengo mi dinero ${myMoney}`);
}).catch( err => console.error('Error en mi promesa', err))
.finally( () => console.log('Finally se ejecuta siempre') );

