import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'KA399vAbMCnp5UOZFLkrS9pZTAQ3Yj78';

const createImageInsideDOM = (url:string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.append(img);
}

const getRandomGifUrl = async() : Promise<string> => {
    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`);
    const {data} : GiphyRandomResponse = await response.json() as GiphyRandomResponse;
    return data.images.original.url;
}

getRandomGifUrl().then( (url) => createImageInsideDOM(url) )
.catch( (err) => console.error('Error al obtener el GIF', err) );

