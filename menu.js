/* TAYSTEEZ MENU: this is the only file you need to edit.

   Change the words between the quotes, or the price number.
   Keep the quotes and commas where they are.
   To hide a price, set it to 0 and the site shows "Priced per request".
   To remove a dish, delete its whole line.
   To add a dish, copy a line, paste it below, and give it a new id.
   family:true  puts it under Family meal preps
   special:true puts it on the Special menu
   pizza:true   lets customers choose the ground chicken crust
   badge is an optional label shown above the name
   photo is the picture's name in the images folder, without .jpg */

const FORM_URL = 'https://formspree.io/f/mzegygvo';        /* form service address, so requests reach your email */
const OPEN = false;         /* false = "Opening soon, join the list", prices and allergens hidden. true = taking requests */
const SPECIAL_DAYS = 7;     /* days of notice for the Special menu */

/* SOCIAL LINKS: paste the full address between the quotes. Empty ones stay hidden. */
const SOCIAL = {
  Instagram: 'https://www.instagram.com/tay_steez/',
  TikTok: '',
  YouTube: '',
  Facebook: '',
  Linktree: 'https://linktr.ee/tay_steez'
};

const MEALS = [
  {id:'break-wrap', name:'Loaded breakfast wrap', text:'Egg, sliced meat, melted cheese and greens in a toasted tortilla', price:0, has:'Contains egg, wheat, milk, others to be confirmed', photo:'breakfast-wrap'},
  {id:'pasta', name:'Creamy tomato pasta', text:'Ribbon pasta, spinach and grated cheese', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'pasta'},
  {id:'shrimp', name:'Shrimp with cauliflower rice', text:'Saucy shrimp, cauliflower rice, broccoli and lemon', price:0, has:'Contains shellfish, others to be confirmed', photo:'shrimp-cauliflower'},
  {id:'chx-wrap', name:'Chicken avocado wrap', text:'Toasted wrap with roasted potatoes', price:0, has:'Contains wheat, others to be confirmed', photo:'chicken-avocado-wrap'},
  {id:'lettuce', name:'Chicken lettuce cups', text:'Browned chicken and mushrooms over crisp lettuce and greens', price:0, has:'Allergens, others to be confirmed', photo:'lettuce-cups'},
  {id:'noodles', name:'Braised chicken and noodles', text:'Browned chicken thigh over savory noodles', price:0, has:'Contains wheat, others to be confirmed', photo:'chicken-noodles'},
  {id:'rolls', name:'Crispy stuffed rolls', text:'Golden rolls with a creamy drizzle and green sauce', price:0, has:'Contains wheat, others to be confirmed', photo:'crispy-rolls'},
  {id:'fam-penne', family:true, name:'Meatball penne tray', text:'Penne in tomato sauce with meatballs and grated cheese', price:0, has:'Contains wheat, milk, others to be confirmed', photo:'meatball-penne'},
  {id:'fam-pizza', family:true, pizza:true, badge:'Chicken crust available', name:'Sausage and mushroom pizza', text:'Tomato sauce, melted cheese, cherry tomatoes', price:0, has:'Contains milk, wheat in the regular crust, others to be confirmed', photo:'pizza'},
  {id:'fam-pepperoni', family:true, pizza:true, badge:'Chicken crust available', name:'Pepperoni and jalapeño pizza', text:'Tomato sauce, melted cheese, fresh jalapeño', price:0, has:'Contains milk, wheat in the regular crust, others to be confirmed', photo:'pepperoni-jalapeno'},
  {id:'fam-olive', family:true, pizza:true, badge:'Chicken crust available', name:'Pepperoni, mushroom and olive pizza', text:'Tomato sauce, melted cheese, onion and black olives', price:0, has:'Contains milk, wheat in the regular crust, others to be confirmed', photo:'olive-pizza'},
  {id:'fam-tomato', family:true, pizza:true, badge:'Chicken crust available', name:'Tomato and herb pizza', text:'Browned cheese, cherry tomatoes, herbs, chili flakes', price:0, has:'Contains milk, wheat in the regular crust, others to be confirmed', photo:'tomato-herb-pizza'},
  {id:'fam-scallion', family:true, pizza:true, badge:'Chicken crust available', name:'Salami and scallion pizza', text:'Browned cheese, green onion and sesame', price:0, has:'Contains milk, sesame, wheat in the regular crust, others to be confirmed', photo:'scallion-pizza'},
  {id:'fam-mush', family:true, pizza:true, badge:'Chicken crust available', name:'Mushroom pizza with arugula salad', text:'Browned cheese and mushrooms, with a crumbled cheese salad', price:0, has:'Contains milk, wheat in the regular crust, others to be confirmed', photo:'mushroom-pizza'},
  {id:'steak-shrimp', special:true, name:'Steak and shrimp plate', text:'Sliced steak, spiced shrimp and cabbage, potatoes and greens', price:0, has:'Contains shellfish, others to be confirmed', photo:'steak-shrimp'},
  {id:'steak-kimchi', special:true, name:'Steak, potatoes and radish kimchi', text:'Sliced steak with browned potatoes and wilted greens', price:0, has:'Allergens, others to be confirmed', photo:'steak-kimchi'},
  {id:'steak', special:true, name:'Grilled steak dinner', text:'One steak per person with onions, mushrooms, mashed potatoes and broccoli', price:0, has:'Contains milk, others to be confirmed', photo:'steak'},
  {id:'steak-noodles', special:true, name:'Steak and mushroom noodles', text:'Seared steak over savory noodles with mushrooms, onions and kimchi', price:0, has:'Contains wheat, sesame, others to be confirmed', photo:'steak-noodles'},
  {id:'steak-dumplings', special:true, name:'Steak, dumplings and kimchi', text:'Sliced steak with glazed dumplings, mushrooms and kimchi', price:0, has:'Contains wheat, others to be confirmed', photo:'steak-dumplings'}
];
