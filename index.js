'use strict';
const POKE_URL = `https://dummyjson.com/products`;
const url = new URL(POKE_URL);

// const params = new URLSearchParams('?limit=10&skip=10&select=title,price');
const params = new URLSearchParams({
  limit: 5,
  skip: 2,
});

// params.toString();

// console.log(params.toString());

async function getPokemon() {
  try {
    const response = await fetch(`${url}?${params}`);
    if (!response.ok) {
      throw new Error('Something went wrong');
    }
    const data = await response.json();
    console.log(data);
    // const {results} = await response.json();
    // console.log(results[0]);
  } catch (error) {
    console.log(error.message);
    throw Error(error);
  }
}

getPokemon();
