/* TAYSTEEZ MENU: this is the only file you need to edit.

   Change the words between the quotes, or the price number.
   Keep the quotes and commas where they are.
   To hide a price, set it to 0 and the site shows "Priced per request".
   To remove a dish, delete its whole line.
   To add a dish, copy a line, paste it below, and give it a new id.
   family:true  puts it under Family meal preps
   special:true puts it on the Special menu
   photo is the picture's name in the images folder, without .jpg */

const FORM_URL = '';        /* form service address, so requests reach your email */
const OPEN = false;         /* false = "Opening soon, join the list", prices and allergens hidden. true = taking requests */
const SPECIAL_DAYS = 7;     /* days of notice for the Special menu */

const MEALS = [
  {id:'pasta', name:'Creamy tomato pasta', text:'Ribbon pasta, spinach and grated cheese', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'pasta'},
  {id:'noodles', name:'Braised chicken and noodles', text:'Browned chicken thigh over savory noodles', price:0, has:'Contains wheat, others to be confirmed', photo:'chicken-noodles'},
  {id:'break-wrap', name:'Loaded breakfast wrap', text:'Egg, sliced meat, melted cheese and greens in a toasted tortilla', price:0, has:'Contains egg, wheat, milk, others to be confirmed', photo:'breakfast-wrap'},
  {id:'burrito', name:'Breakfast burrito with fresh salsa', text:'Egg and browned filling in a toasted tortilla', price:0, has:'Contains egg, wheat, others to be confirmed', photo:'burrito'},
  {id:'avo-wrap', name:'Toasted wrap with avocado', text:'Cut in half, with avocado, cucumber and tomato salsa', price:0, has:'Contains wheat, others to be confirmed', photo:'avocado-wrap'},
  {id:'rolls', name:'Crispy stuffed rolls', text:'Golden rolls with a creamy drizzle and green sauce', price:0, has:'Contains wheat, others to be confirmed', photo:'crispy-rolls'},
  {id:'fam-pizza', family:true, name:'Sausage and mushroom pizza', text:'Tomato sauce, melted cheese, cherry tomatoes', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'pizza'},
  {id:'fam-pepperoni', family:true, name:'Pepperoni and jalapeño pizza', text:'Tomato sauce, melted cheese, fresh jalapeño', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'pepperoni-jalapeno'},
  {id:'fam-tomato', family:true, name:'Tomato and herb pizza', text:'Browned cheese, cherry tomatoes, herbs, chili flakes', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'tomato-herb-pizza'},
  {id:'fam-scallion', family:true, name:'Salami and scallion pizza', text:'Browned cheese, green onion and sesame', price:0, has:'Contains wheat, milk, sesame, others to be confirmed', photo:'scallion-pizza'},
  {id:'steak', special:true, name:'Grilled steak dinner', text:'One steak per person with onions, mushrooms, mashed potatoes and broccoli', price:0, has:'Contains milk, others to be confirmed', photo:'steak'},
  {id:'steak-noodles', special:true, name:'Steak and mushroom noodles', text:'Seared steak over savory noodles with mushrooms, onions and kimchi', price:0, has:'Contains wheat, sesame, others to be confirmed', photo:'steak-noodles'},
  {id:'steak-dumplings', special:true, name:'Steak, dumplings and kimchi', text:'Sliced steak with glazed dumplings, mushrooms and kimchi', price:0, has:'Contains wheat, others to be confirmed', photo:'steak-dumplings'}
];
