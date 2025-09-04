import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-product-details',
  imports: [CommonModule,RouterModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  productId: number | null = null;
  product: any = null;
  products = 
  [
    {id: 1, name: "Donuts", price: 10, location: "Dunkin' Donuts", availability: "In Stock"},
    {id: 2, name: "Coffee", price: 5, location: "Starbucks", availability: "In Stock"},
    {id: 3, name: "Bagel", price: 7, location: "Einstein Bros", availability: "Out of Stock"},
    {id: 4, name: "Sandwich", price: 12, location: "Subway", availability: "In Stock"},
    {id: 5, name: "Pizza", price: 15, location: "Domino's", availability: "In Stock"},
    {id: 6, name: "Ice Cream", price: 8, location: "Baskin Robbins", availability: "Out of Stock"},
    {id: 7, name: "Burger", price: 11, location: "McDonald's", availability: "In Stock"},
    {id: 8, name: "Fries", price: 4, location: "Wendy's", availability: "In Stock"},
    {id: 9, name: "Salad", price: 9, location: "Panera Bread", availability: "In Stock"},
    {id: 10, name: "Taco", price: 6, location: "Taco Bell", availability: "Out of Stock"},
    {id: 11, name: "Sushi", price: 18, location: "Sushi Express", availability: "In Stock"},
    {id: 12, name: "Steak", price: 25, location: "Outback Steakhouse", availability: "In Stock"},
    {id: 13, name: "Chicken Nuggets", price: 7, location: "KFC", availability: "In Stock"},
    {id: 14, name: "Pasta", price: 14, location: "Olive Garden", availability: "Out of Stock"},
    {id: 15, name: "Hot Dog", price: 5, location: "Nathan's Famous", availability: "In Stock"},
    {id: 16, name: "Falafel", price: 8, location: "Falafel King", availability: "In Stock"},
    {id: 17, name: "Ramen", price: 13, location: "Ichiran", availability: "In Stock"},
    {id: 18, name: "Curry", price: 12, location: "Curry House", availability: "Out of Stock"},
    {id: 19, name: "Dumplings", price: 9, location: "Din Tai Fung", availability: "In Stock"},
    {id: 20, name: "Pho", price: 11, location: "Pho 24", availability: "In Stock"},
    {id: 21, name: "Gyro", price: 10, location: "Greek Grill", availability: "In Stock"},
    {id: 22, name: "Burrito", price: 9, location: "Chipotle", availability: "In Stock"},
    {id: 23, name: "Waffles", price: 8, location: "Waffle House", availability: "Out of Stock"},
    {id: 24, name: "Pancakes", price: 7, location: "IHOP", availability: "In Stock"},
    {id: 25, name: "Samosa", price: 4, location: "Bombay Bites", availability: "In Stock"},
    {id: 26, name: "Shawarma", price: 10, location: "Shawarma Palace", availability: "In Stock"},
    {id: 27, name: "Fried Rice", price: 8, location: "Panda Express", availability: "In Stock"},
    {id: 28, name: "Fish & Chips", price: 13, location: "London Pub", availability: "Out of Stock"},
    {id: 29, name: "Cheesecake", price: 6, location: "Cheesecake Factory", availability: "In Stock"},
    {id: 30, name: "Brownie", price: 5, location: "Bakery Bliss", availability: "In Stock"}
  ];
    constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId) || null;
  }
}