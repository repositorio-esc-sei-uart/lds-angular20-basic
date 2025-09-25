import { Component } from '@angular/core';
import { Producto, Productos } from '../../services/products';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  productos: Producto[] = [];
  private product:Productos;

  constructor() {
    this.product = new Productos();
    this.productos = this.product.getProducts();
  }
}
