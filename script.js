function twitter(){
    document.querySelector('.twitter').addEventLisenter('click', () =>{
        window.location.href='https://x.com/ireaderinokun'
    });

function escapeRegex(string){
    const input = document.querySelector('input');
    const postsContainer = document.getElementById('posts');
    const postCountText = document.getElementById('postsn');
    if(input){
        input.addEventListener('keypress' , function (e) {
            if(e.key === 'Enter'){
                const query = input.value.trim();
                if (query !== ""){
                //fetch('https://bitsofco.de/archive/')
                window.location.href = 'https://www.google.com/search?q=site:birsofcode.de ${encodeURIComponent(query)}';

                postContainer.innerHTML='';

                const article = document.querySelectorAll('.article');
                const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');

                let count = 0 ;
                articles.forEach(article = > {
                    const title = article.querySelector('h1,h2,h3')?.innerText || "No title";
                    const link =article.querySelector('a')?.href || "#";
                    const text =  article.innerText;

                    if(regex.test(text)) {
                        count++;
                        const highlightedText= text.replace(regex, '<mark>$1</mark>');
                        const articleDiv = document.createElement('div') ;\
                        articleDiv.innerHTML = `
                            <a href="${link}" target="_blank"><h2>${title}</h2></a>
                            <p>${highlightedText.slice(0,300)}...</p>
                        `;
                        postContainer.appendChild(articleDiv);
                    }
                });
                if (postCountText){
                    postCountText.textContent = `${count} results found`;
                }

            }
        }
    
    });
}
