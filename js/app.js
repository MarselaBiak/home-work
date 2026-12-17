"use strict";

let allPosts = []
const userlist = document.querySelector('#users')
const postsContainer = document.querySelector('#posts')
const search = document.querySelector('#search')
let searchTimer = null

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
    if(userId === ''){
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

        allPosts = posts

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
    clearTimeout(searchTimer)
    allPosts = []
    search.value= ''
    postsContainer.textContent = ''
    const userId = userlist.value

    loadPosts(userId)
})

const commentsCache = {}

function loadComments(postId, commentsBox, targetBtn, commentsError) {
    getComments(postId)

    .then((comments) => {
        commentsError.textContent = ''
        commentsCache[postId] = comments
        commentsBox.textContent = ''
        comments.forEach(comment => commentsBox.append(createCommentItem(comment)))
        targetBtn.textContent = 'Скрыть комментарии'
    })

    .finally(() => {
        targetBtn.disabled = false
    })

    .catch((error) => {
        showCommentError(commentsError, error.message, () => targetBtn.click())
        console.log(error.message)
        commentsBox.classList.add('hidden')
        targetBtn.textContent = 'Показать комментарии'
    })
    
}

postsContainer.addEventListener('click', (event) => {
    const targetBtn = event.target.closest('[data-comment-btn]')

    if(!targetBtn) return

    const post = targetBtn.closest('[data-post-id]')
    const commentsBox = post.querySelector('ul')
    const postId = post.dataset.postId
    const commentsError = post.querySelector('.comments-error')
    commentsBox.classList.toggle('hidden')

    if(commentsBox.classList.contains('hidden')){
        targetBtn.textContent = 'Показать комментарии'
        return
    } 

    if(commentsCache[postId] !== undefined){
        if(commentsBox.children.length === 0){
            commentsCache[postId].forEach(comment => commentsBox.append(createCommentItem(comment)))
        }
        targetBtn.textContent = 'Скрыть комментарии'
        return
    }

    targetBtn.textContent = 'Загрузка...'
    targetBtn.disabled = true

    loadComments(postId, commentsBox, targetBtn, commentsError)
})



search.addEventListener('input', () => {
    clearTimeout(searchTimer)

    const searchText = search.value.toLowerCase().trim() 

    searchTimer = setTimeout(() => {
        const result = allPosts.filter(post => post.title.toLowerCase().includes(searchText))
        console.log(`filter: ${searchText}`)

        const find = document.createElement('p')

        postsContainer.textContent = ''

        postsContainer.append(find)

        if(result.length === 0){
            find.textContent = 'Ничего не найдено'
            return
        }

        find.textContent = `Найдено публикаций: ${result.length}`

        result.forEach(post => postsContainer.append(createPostCard(post)))

    }, 400)

    

})
















