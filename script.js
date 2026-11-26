const itemForm = document.querySelector('#item-form');
const itemInput = document.querySelector('#item-input');
const list = document.querySelector('.items');
const addItemsButton = document.querySelector('.btn');
const filter = document.querySelector('.filter');
const clearAll = document.querySelector('.btn-clear');

function displayItems() {
  const storageItems = JSON.parse(localStorage.getItem('items')) || [];
  storageItems.forEach((item) => createItem(item));
  checkUI();
}

function createItem(item) {
  const li = document.createElement('li');
  const button = document.createElement('button');
  const icon = document.createElement('i');
  const listText = document.createTextNode(item);

  button.className = 'remove-item btn-link text-red';
  icon.className = 'fa-solid fa-xmark';

  li.appendChild(listText);
  button.appendChild(icon);
  li.appendChild(button);
  list.appendChild(li);

  icon.addEventListener('click', () => {
    if (confirm(`Are you sure you want to remove ${item} from the list?`)) {
      li.remove();
      removeFromLocalStorage(item);
      checkUI();
    }
  });
}

function addToLocalStorage(item) {
  let storageItems;
  if (localStorage.getItem('items') === null) {
    storageItems = [];
  } else {
    storageItems = JSON.parse(localStorage.getItem('items'));
  }
  storageItems.push(item);
  localStorage.setItem('items', JSON.stringify(storageItems));
}

function removeFromLocalStorage(item) {
  let storageItems = JSON.parse(localStorage.getItem('items')) || [];
  storageItems = storageItems.filter((i) => i !== item);
  localStorage.setItem('items', JSON.stringify(storageItems));
}

function addItem(e) {
  e.preventDefault();
  const newItem = itemInput.value.trim();

  if (newItem === '') {
    alert('Please add an item!');
    return;
  }
  const storageItems = JSON.parse(localStorage.getItem('items')) || [];
  const ifItemExists = storageItems.some(
    (item) => item.toUpperCase() === newItem.toUpperCase(),
  );
  if (ifItemExists) {
    alert(`${newItem} is already on the list!`);
    return (itemInput.value = '');
  }

  createItem(newItem);
  addToLocalStorage(newItem);
  checkUI();

  itemInput.value = '';
  itemInput.focus();
}

function filterItems(e) {
  const items = list.querySelectorAll('li');
  const text = e.target.value.toUpperCase();
  let matches = 0;
  const noMatch = document.querySelector('.no-match');

  items.forEach((item) => {
    const itemName = item.firstChild.textContent.toUpperCase();
    if (itemName.includes(text)) {
      item.style.display = 'flex';
      matches++;
    } else {
      item.style.display = 'none';
    }
  });
  if (matches === 0 && text !== '') {
    noMatch.style.display = 'block';
  } else {
    noMatch.style.display = 'none';
  }
}

function clearList() {
  if (confirm('Are you sure you wan to clear the shopping list?')) {
    list.innerHTML = '';
    localStorage.removeItem('items');
  }
  filter.value = '';
  checkUI();
}

function checkUI() {
  const listOfItems = list.querySelectorAll('li');

  if (listOfItems.length === 0) {
    clearAll.style.display = 'none';
    filter.style.display = 'none';
  } else {
    clearAll.style.display = 'block';
    filter.style.display = 'block';
  }
}

itemForm.addEventListener('submit', addItem);
clearAll.addEventListener('click', clearList);
filter.addEventListener('input', filterItems);
document.addEventListener('DOMContentLoaded', displayItems);
checkUI();
