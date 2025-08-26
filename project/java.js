const loadButton = document.getElementById('load-btn');
const clearButton = document.getElementById('clear-btn');
const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const upLoadMore = document.getElementById('upload-more');
const errorContainer = document.querySelector('.error-connect');

document.addEventListener('DOMContentLoaded', () => {
    loadButton.addEventListener("click", loadPhotos);
    clearButton.addEventListener("click", clearGallery);
    upLoadMore.addEventListener("click", loadPhotos)
})


async function loadPhotos (){
    try{
        showLoading(true)
        const response = await fetch('https://dog.ceo/api/breeds/image/random/6');
        if(!response.ok){
            throw new Error(`Ошибка:
                ${response.status} 
                ${response.statusText}`)
        }
        const data = await response.json();
        setTimeout(() => {
            showLoading(false)
            renderGallery(data)
            upLoadPhotos()
            showError('')
        }, 2000);
    }catch(error){
        showError(`Произошла ошибка: ${error.message}`);
        console.error('Ошибка загрузки:', error);
    }
}
function renderGallery (photos){
    photos.message.forEach(url => {
        const item = document.createElement('div');
        item.className = 'gallery-item'
        const img = document.createElement('img')
        img.className = 'gallery-img'
        img.src = url;
        img.loading = 'lazy';
        img.onclick = () => viewFullImage(url);

        item.appendChild(img);
        gallery.appendChild(item);
    });
}

function viewFullImage(url) {
    window.open(url, '_blank');
}

function showError(message) {
    errorContainer.textContent = message;
    errorContainer.style.display = message ? 'block' : 'none';
}

function showLoading(isLoading){
    loader.style.display = isLoading ? 'block' : 'none'
    loadButton.disabled = isLoading;
    clearButton.disabled = isLoading;
}

function clearGallery() {
    gallery.innerHTML = ''
    upLoadMore.style.display = 'none'
}

function upLoadPhotos() {
    upLoadMore.style.display = 'block'
}
