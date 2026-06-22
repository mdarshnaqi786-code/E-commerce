//elements
const productsContainer=document.getElementById('products-container');
const productTemplate=document.getElementById('product-template');
const searchInput=document.getElementById('search-input');
const categoryFilter=document.getElementById('category-filter');

const cartCount=document.getElementById('cart-count');
const cartCountHeader=document.getElementById('cart-count-header');
const cartTotal=document.getElementById('cart-total');
const cartItems=document.getElementById('cart-items');

const cartBtn=document.getElementById('cart-btn');

const modal=document.getElementById('product-modal');
const closeModal=document.getElementById('close-modal');
const modalImage=document.getElementById('modal-image');
const modalTitle=document.getElementById('modal-title');
const modalCategory=document.getElementById('modal-category');
const modalPrice=document.getElementById('modal-price');
const modalRating=document.getElementById('modal-rating');
const modalDescription=document.getElementById('modal-description');

let allProducts=[];
let cart=[];

//display products
function displayProducts(products){

productsContainer.innerHTML='';

products.forEach(product=>{

const productElement=productTemplate.content.cloneNode(true);

productElement.querySelector('.product-image').src=product.thumbnail;
productElement.querySelector('.product-title').textContent=product.title;
productElement.querySelector('.product-category').textContent='Category: '+product.category;
productElement.querySelector('.product-price').textContent='$'+product.price;

const addCartBtn=productElement.querySelector('.add-cart-btn');

addCartBtn.addEventListener('click',(event)=>{

event.stopPropagation();

cart.push(product);

cartCount.textContent=cart.length;
cartCountHeader.textContent=cart.length;

const total=cart.reduce((sum,item)=>sum+item.price,0);
cartTotal.textContent=total.toFixed(2);

const cartProduct=document.createElement('div');
cartProduct.classList.add('cart-product');

cartProduct.innerHTML=`<img src="${product.thumbnail}"><div><h4>${product.title}</h4><p>$${product.price}</p></div>`;

cartItems.appendChild(cartProduct);

});

const card=productElement.querySelector('.card');

card.addEventListener('click',()=>{

modal.style.display='flex';

modalImage.src=product.thumbnail;
modalTitle.textContent=product.title;
modalCategory.textContent='Category: '+product.category;
modalPrice.textContent='Price: $'+product.price;
modalRating.textContent='Rating: '+product.rating;
modalDescription.textContent=product.description;

});

productsContainer.appendChild(productElement);

});
}

fetch('https://dummyjson.com/products')
.then(res=>res.json())
.then(data=>{
allProducts=data.products;
displayProducts(allProducts);
});

fetch('https://dummyjson.com/products/categories')
.then(res=>res.json())
.then(categories=>{
categories.forEach(category=>{
const option=document.createElement('option');
option.value=category.slug;
option.textContent=category.name;
categoryFilter.appendChild(option);
});
});

function filterProducts(){

const searchTerm=searchInput.value.toLowerCase();
const selectedCategory=categoryFilter.value;

const filtered=allProducts.filter(product=>{
const matchSearch=product.title.toLowerCase().includes(searchTerm);
const matchCategory=selectedCategory==='all'||product.category===selectedCategory;
return matchSearch && matchCategory;
});

displayProducts(filtered);
}

searchInput.addEventListener('input',filterProducts);
categoryFilter.addEventListener('change',filterProducts);

closeModal.addEventListener('click',()=>{
modal.style.display='none';
});

cartBtn.addEventListener('click',()=>{
document.querySelector('.cart-info').scrollIntoView({behavior:'smooth'});
});
