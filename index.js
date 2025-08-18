import { blogData } from "./blogdata.js";

const blogPostsContainer = document.getElementById('blog-posts')
const heroContainer = document.getElementById('hero-container')

document.addEventListener('click', function(e) {
    console.log(e.target.parentElement.id)
    localStorage.setItem('postId', e.target.parentElement.id)
})

function loadPosts(){
    let htmlString = ''

    blogData.forEach((post) => {
        const { date, title, image, content, uuid, isHeroPost } = post

        let contentString = content[0].substring(0,110) + ' ...'

        if (isHeroPost){
            heroContainer.innerHTML = `
                <p class="date">${date}</p>
                <a href="blogpost.html" id="${uuid}"><h2>${title}</h2></a>
                <p>${contentString}</p>
            `

            heroContainer.style.backgroundImage = `url("${image}")`
        }
        else {
            htmlString += `
                <div class="blog-post-summary">
                    <div class="img-container">
                        <img class="blog-summary-img" src="${image}">
                    </div>
                    <p class="date">${date}</p>
                    <a href="blogpost.html" id="${uuid}"><h2>${title}</h2></a>
                    <p>${contentString}</p>
                </div>
        `
        }
    })

    return htmlString
}

function renderPosts(htmlString){
    blogPostsContainer.innerHTML = htmlString
}

renderPosts(loadPosts())

// let contentString = content.map((paragraph) => `<p>${paragraph}</p>`).join('')