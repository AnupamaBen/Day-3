import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Accordion } from '../accordion/accordion';

@Component({
  imports: [Carousel, Accordion],
  selector: 'app-home1',
  styleUrl: './home1.css',
  templateUrl: './home1.html',
})
export class Home1 {}
