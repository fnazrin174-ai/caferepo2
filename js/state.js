const defaultMenuItems = [
  { id: 1, name: "Cinnamon Fireside Latte", category: "Hot Coffee", price: 210, desc: "Double espresso blended with steamed milk and Ceylon cinnamon.", emoji: "☕", photo: "" },
  { id: 2, name: "Snowcap Mocha", category: "Hot Coffee", price: 240, desc: "Dark cocoa espresso crowned with whipped cream and white chocolate.", emoji: "🍫", photo: "" },
  { id: 3, name: "Vanilla Frost Cold Brew", category: "Cold Brews", price: 225, desc: "Slow-steeped cold brew topped with vanilla sweet cream.", emoji: "🧊", photo: "" },
  { id: 4, name: "Frosted Almond Croissant", category: "Winter Pastries", price: 185, desc: "Buttery pastry filled with almond frangipane and snow sugar.", emoji: "🥐", photo: "" },
  { id: 5, name: "Truffle Herb Grilled Cheese", category: "Snacks", price: 260, desc: "Sourdough toast melted with aged cheddar, mozzarella, and thyme.", emoji: "🥪", photo: "" }
];

const defaultFeedback = [
  { id: 101, name: "Meera K.", item: "Cinnamon Fireside Latte", rating: 5, comment: "Felt like stepping into a snowy cabin!", date: "Dec 27, 2026" }
];

let menuItems = JSON.parse(localStorage.getItem('fb_menu_items')) || defaultMenuItems;
let cart = JSON.parse(localStorage.getItem('fb_cart')) || [];
let feedbacks = JSON.parse(localStorage.getItem('fb_feedbacks')) || defaultFeedback;
let pageHistory = ['home'];

function saveState() {
  localStorage.setItem('fb_menu_items', JSON.stringify(menuItems));
  localStorage.setItem('fb_cart', JSON.stringify(cart));
  localStorage.setItem('fb_feedbacks', JSON.stringify(feedbacks));
}