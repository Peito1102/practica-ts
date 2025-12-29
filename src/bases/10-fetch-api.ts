import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'KA399vAbMCnp5UOZFLkrS9pZTAQ3Yj78';

const createImageInsideDOM = (url:string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.append(img);
}


const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`);
    myRequest.then((response) => {  
    console.log(response);
    return response.json();
    }).then(({data} : GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    createImageInsideDOM(imageUrl);
    }).catch((err) => {
    console.error('Error al obtener el GIF', err);
    });

