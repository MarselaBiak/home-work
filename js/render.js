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

    publication.dataset.postId = post.id

    headText.textContent = post.title
    text.textContent = post.body
    btn.textContent = 'Показать комментарии'

    textContainer.append(headText)
    textContainer.append(text)
    publication.append(textContainer)
    publication.append(btn)
    publication.append(comments)

    return publication
}

function userRender(user) {
    const option = document.createElement('option')

    option.value = user.id
    option.textContent = user.name

    select.append(option)
}






