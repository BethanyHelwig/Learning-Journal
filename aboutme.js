import { blogData } from "./blogdata.js";
// import { renderRecentPosts } from "./blogpost.js"

const postId = localStorage.getItem('postId')
const recentPostsAboutMe = document.getElementById('recent-posts-about-me')

document.addEventListener('click', function(e) {
    console.log(e.target.parentElement.id)
    localStorage.setItem('postId', e.target.parentElement.id)
})

function renderRecentPosts(container){
    let morePosts = blogData.slice(0, 3)

    let postsString = '<h3 class="sub-heading">Recent Posts</h3>'

    morePosts.forEach((post) => {
        const { date, title, image, content, uuid } = post

        let contentString = content[0].substring(0,110) + ' ...'

        postsString +=
            `<div class="blog-post-summary">
                <div class="img-container">
                    <img class="blog-summary-img" src="${image}">
                </div>
                <p class="date">${date}</p>
                <a href="blogpost.html" id="${uuid}"><h2>${title}</h2></a>
                <p>${contentString}</p>
            </div>
        `
    })

    container.innerHTML = postsString
}

renderRecentPosts(recentPostsAboutMe)