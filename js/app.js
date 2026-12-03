"use strict";

const userlist = document.querySelector('#users')
const postsContainer = document.querySelector('#posts')

function loadUsers() {
    showLoader('Загрузка авторов...')

    getUsers()

    .then((users) => {
        users.forEach(user => userRender(user))
    })

    .finally(() => {
        clearStatus()
    })

    .catch((error) => {
        showError(error.message, loadUsers)
        console.log(error.message)
    })

}

loadUsers()

function loadPosts(userId) {
    if(userId === '0'){
        clearStatus() 
        return
    } 

    showLoader('Загрузка публикаций...')
    console.log(userId)

    getPosts(userId)

    .then((posts) => {
        if(userlist.value !== userId) return

        postsContainer.textContent = ''
        const counter = document.createElement('p')
        counter.textContent = `Найдено публикаций : ${posts.length}`
        postsContainer.append(counter)

        posts.forEach(post => postsContainer.append(createPostCard(post)))
    })

    .finally(() => {
        if(userlist.value !== userId) return
    
        clearStatus()
    })

    .catch((error) => {
        if(userlist.value !== userId) return

        showError(error.message, () => loadPosts(userId))
        console.log(error.message)
    })
}

userlist.addEventListener('change', () => {
    postsContainer.textContent = ''
    const userId = userlist.value

    loadPosts(userId)
})

function loadComments(postId) {
    getComments(postId)

    .then((comments) => {
        
    })

    .finally(() => {
        
    })

    .catch((error) => {
        showError(error.message, () => loadComments(postId))
        console.log(error.message)
    })
    
}

postsContainer.addEventListener('click', (event) => {
    event.preventDefault()

    const targetBtn = event.target.closest('button')

    if(!targetBtn) return

    console.log(targetBtn)

    const post = targetBtn.closest('[data-post-id]')
    const postId = post.dataset.postId

    console.log(postId);
    
    loadComments(postId)




})








