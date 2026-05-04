import menu1 from './assets/menu-1.jpg'
import menu2 from './assets/menu-2.jpg'
import menu3 from './assets/menu-3.jpg'
import menu4 from './assets/menu-4.jpg'
import menu5 from './assets/menu-5.jpg'
import menu6 from './assets/menu-6.jpg'
import menu7 from './assets/menu-7.jpg'
import menu8 from './assets/menu-8.jpg'

export const menuItems = [
{
name: 'Caffe Americano',
img:menu1,
price:'$4.95',
description:'Espresso shots topped with hot water',
category:'Hot Coffees'
},

{
name: 'Cappuccino',
img:menu2,
price:'$8.90',
description:'Dark, Rich in flavour espresso lies in wait under a smoothed',
category:'Hot Coffees'
},

{
name: 'Frappuccino',
img:menu3,
price:'$12.95',
description:'Mocha sauce and Frappuccino chips blended with with Frappu',
category:'Coffees'
},

{
name: 'Cold coffee',
img:menu4,
price:'$8.95',
description:'Everybody’s favourite indulgence.',
category:'Cold Coffees'
},

{
name: 'Caffe Latte',
img:menu5,
price:'$10.95',
description:'Our dark, Rich in flavour espresso balanced with.',
category:'Cold Coffees'
},

{
name: 'Cortado',
img:menu6,
price:'$6.95',
description:'A perfect espresso shot topped with steamed milk.',
category:'Coffees'
},
{
name: 'Hazelnut Cortado',
img:menu7,
price:'$17.95',
description:'Intense Ristretto shots infused with warm Hazelnut notes',
category:'Coffees'
},

{
name: 'Caramel Latte',
img:menu8,
price:'$36.95',
description:'Starbucks Signature Iced Latte with elevated with zero sugar',
category:'Cold Coffees'
},

];

import product1 from './assets/product-1.jpg'
import product2 from './assets/product-2.jpg'
import product3 from './assets/product-3.jpg'
import product4 from './assets/product-4.jpg'


export const products = [
    {
name: 'Pike Place Roast',
img:product1,
price:'$14.98',
type:'Medium Roast',
description:'Smooth and Balanced',
    },

      {
name: 'Pike Place Roast',
img:product2,
price:'$18.08',
type:'Medium Roast',
description:'Smooth and Balanced',
    },

      {
name: 'Pike Place Roast',
img:product3,
price:'$29.38',
type:'Medium Roast',
description:'Smooth and Balanced',
    },

      {
name: 'Pike Place Roast',
img:product4,
price:'$21.34',
type:'Medium Roast',
description:'Smooth and Balanced',
    },
];

export const reviews =[
    {
        name:'Shazia Hussain',
        rating: 3.5,
        comment:'Ive visited the Starbucks Coffee shop in Preston twice and both times, last visit on 1/5/26 I have received good service from the girl called ISLA, she was very helpful and very patient both times I asked for any help. She is always smiling and happy and always willing to help. I will always visit.',
        date:'May 1, 2026'
    },
    {
        name:'Robin Poulsen',
        rating: 5,
        comment:'Vanessa and Sam at Station Square Starbucks filled up my water container for free with filtered cold water. And when the heat is on it was welcoming. Highly recommended stop. Vanessa also asked if I wanted ice.💗',
        date:'May 1, 2026'
    },
    {
        name:'Brenda Kitchen',
        rating: 4.5,
        comment:'The New Chai latte tea is horrible. Why would they so drastically change the taste of a product. As one of the least egregious sugary drink on the menu, they have managed to make a drink that tastes like warm water with a splash of milk. There is no chai spices or tea flavor. Very disappointing. ',
        date:'May 3, 2026'
    },
];

import blog1 from './assets/blog-1.jpg'
import blog2 from './assets/blog-2.jpg'
import blog3 from './assets/blog-3.jpg'

export const blogs =[
    {
        title: 'The Art of Coffee Brewing',
        date:'May 1, 2026',
        excerpt:'Altitude & Microclimate: We only purchase arabica coffees that grow at higher elevations, which have a microclimate— temperature, sunlight, rainfall—that makes it ideal for growing high-quality coffees. The coffee cherry grows at a slower rate in high altitudes with warm temperatures during the day and cooler temperatures at night. This in turn produces beans with a complex flavor profile. The prime growing altitude of coffee varies by region',
        img: blog1,
    },
    {
        title: 'Celebrating Sumatra Coffee and Gender Diversity at Starbucks',
        date:'May 1, 2026',
        excerpt:'As we celebrate International Womens Day, Starbucks reaffirms its commitment to gender diversity. With 40% of our workforce in India being women and several stores led entirely by female partners, were proud to empower women every day. Heres to the strength and resilience of women, both in coffee farming and beyond. Raise your cup and toast to women: strong like coffee, inspiring like no other.',
        img: blog2,
    },
    {
        title: 'Coffee Agriculture and Farming',
        date:'May 2, 2026',
        excerpt:'How does the altitude at which coffee grows impact its quality? At high elevations, warm temperatures during the day and cooler temperatures at night slow down the coffee cherry’s growth. More time on the tree means more time for the beans to develop a complex flavor profile. The result of high-grown coffee? A harder, smaller bean rich with complex flavor. And the denser the bean, the darker the roast it can take.',
        img: blog3,
    },
]
