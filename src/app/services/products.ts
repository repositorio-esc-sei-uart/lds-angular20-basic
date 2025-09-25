import { Injectable } from '@angular/core';

export interface Producto {
  id: number,
  name: string,
  description: string,
  price: number,
  image: string
}

@Injectable({
  providedIn: 'root'
})
export class Productos {
  private products:Producto[];

  constructor(){
    this.products = [
      {
        id: 1,
        name: "Honda Transa LP",
        description: "Ideal para la ciudad",
        price: 6500,
        image: 'img/honda-transalp.png'
      },
      {
        id: 2,
        name: "Kawasaky 600",
        description: "Potente y elegante",
        price: 9200,
        image: 'img/kawasaky600.png'
      },
      {
        id: 3,
        name: "Kawasaky KX 250",
        description: "Moderna y económica",
        price: 3900,
        image: 'img/kawasaky-kx-250.png'
      },
      {
        id: 4,
        name: "Suzuki GSX R600",
        description: "Moderna y elegante",
        price: 13900,
        image: 'img/suzuki-gsx-r600.png'
      }
    ]
  }

  getProducts(): Producto[] {
    return this.products;
  }
}
