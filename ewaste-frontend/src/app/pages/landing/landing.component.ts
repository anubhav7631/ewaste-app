import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {

  features = [
    { icon: '♻️', title: 'Easy Disposal',  desc: 'Submit your e-waste items from home with just a few clicks.' },
    { icon: '🚚', title: 'Free Pickup',    desc: 'Schedule a doorstep pickup at a time that suits you.' },
    { icon: '📍', title: 'Track Status',   desc: 'Track your submitted items from pickup to recycling.' },
    { icon: '🌱', title: 'Eco Friendly',   desc: 'All items are recycled by certified and licensed recyclers.' }
  ];

  steps = [
    { number: 1, title: 'Register',        desc: 'Create a free account on our platform.' },
    { number: 2, title: 'Submit Item',     desc: 'Fill in the details of your e-waste item.' },
    { number: 3, title: 'Schedule Pickup', desc: 'Choose your preferred date and address.' },
    { number: 4, title: 'Done!',           desc: 'We collect and recycle it for you safely.' }
  ];

}
