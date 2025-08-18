import { blogData } from "./blogdata.js";

const postId = localStorage.getItem('postId')
const mainPost = document.getElementById('main-post')
const recentPosts = document.getElementById('recent-posts')
const recentPostsAboutMe = document.getElementById('recent-posts-about-me')

console.log(postId)

document.addEventListener('click', function(e) {
    console.log(e.target.parentElement.id)
    localStorage.setItem('postId', e.target.parentElement.id)
})

function renderPost(){
    const postData = blogData.filter((post) => post.uuid === postId)[0]

    const { date, title, image, content, uuid } = postData

    let contentString = content.join(' ')

    mainPost.innerHTML = `
        <div class="img-container">
            <img class="blog-summary-img" src="${image}">
        </div>
        <p class="date">${date}</p>
        <h2>${title}</h2>
        <div id="main-post-body">${contentString}</div>
    `

}

export function renderRecentPosts(container){
    let morePosts = blogData.filter((postObj) => postObj.uuid !== postId).slice(0, 3)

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

renderPost()
renderRecentPosts(recentPosts)