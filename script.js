
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const gifContainer = document.getElementById('gif-container');


const API_KEY = "LIVDSRZULELA"; 
const LIMIT = "8";               


searchBtn.addEventListener('click', function() {
    const query = searchInput.value.trim();
    
    if (query !== "") {
        searchGifs(query);
    } else {
        alert("Please enter a search term first!");
    }
});


searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});


function searchGifs(searchTerm) {
    
    const url = `https://api.tenor.com/v1/search?q=${searchTerm}&key=${API_KEY}&limit=${LIMIT}`;
    
    
    const xhr = new XMLHttpRequest();
    
   
    xhr.open('GET', url, true);
    
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            
            const responseData = JSON.parse(xhr.responseText);
            displayResults(responseData.results);
        } else {
            console.error("Error fetching data from Tenor API. Status code: " + xhr.status);
        }
    };
    
   
    xhr.onerror = function() {
        console.error("Network connection error occurred.");
    };
    
   
    xhr.send();
}


function displayResults(gifs) {
    
    gifContainer.innerHTML = "";
    
    if (gifs.length === 0) {
        gifContainer.innerHTML = `<p class="text-muted">No GIFs found. Try another search!</p>`;
        return;
    }
    
    
    gifs.forEach(function(gif) {
        
        const gifUrl = gif.media[0].tinygif.url;
        const title = gif.title || "Tenor GIF";
        
       
        const colDiv = document.createElement('div');
        colDiv.className = "col-6 col-md-4 col-lg-3"; 
        
        
        const imgElement = document.createElement('img');
        imgElement.src = gifUrl;
        imgElement.alt = title;
        imgElement.className = "gif-item";
        
        
        colDiv.appendChild(imgElement);
        gifContainer.appendChild(colDiv);
    });
}