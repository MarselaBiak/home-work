"use strict";

const messageContainer = document.querySelector('#status')
const select = document.querySelector('#users')

function showLoader(text) {
    messageContainer.textContent = text
}

function clearStatus() {
    messageContainer.textContent = ''
}

function showError(message, onRetry) {
    clearStatus()

    const p = document.createElement('p')
    const btn = document.createElement('button')

    p.textContent = message
    btn.textContent = 'Повторить попытку'

    messageContainer.append(p)
    messageContainer.append(btn)
    
    btn.addEventListener('click', onRetry)
}

function createPostCard(post) {
    const publication = document.createElement('div')
    const textContainer = document.createElement('div')
    const headText = document.createElement('h3')
    const text = document.createElement('p')
    const btn = document.createElement('button')
    const comments = document.createElement('ul')
    const commentsError = document.createElement('div')

    publication.dataset.postId = post.id
    btn.dataset.commentBtn = 'comment'
    commentsError.classList.add('comments-error')
    comments.classList.add('hidden')

    headText.textContent = post.title
    text.textContent = post.body
    btn.textContent = 'Показать комментарии'
    
    textContainer.append(headText)
    textContainer.append(text)
    publication.append(textContainer)
    publication.append(btn)
    publication.append(comments)
    publication.append(commentsError)

    return publication
}

function userRender(user) {
    const option = document.createElement('option')

    option.value = user.id
    option.textContent = user.name

    select.append(option)
}

function createCommentItem(comment) {
    const commentBox = document.createElement('li')
    const username = document.createElement('strong')
    const email = document.createElement('span')
    const text = document.createElement('p')

    username.textContent = comment.name
    email.textContent = comment.email
    text.textContent = comment.body

    commentBox.dataset.id = comment.id

    commentBox.append(username)
    commentBox.append(email)
    commentBox.append(text)

    return commentBox
}

function showCommentError(container, message, onRetry) {
    container.textContent = ''

    const errorText = document.createElement('p')
    const btnRetry = document.createElement('button')
    
    errorText.textContent = message
    btnRetry.textContent = 'Повторить попытку'

    container.append(errorText)
    container.append(btnRetry)

    btnRetry.addEventListener('click', onRetry)
}



















