"use strict";

function delay(ms) {
    const promise = new Promise((resolve) => {

        setTimeout(() => {
            resolve()
        }, ms)

    })

    return promise
}

function request(url) {

    return fetch(url)
    .then((response) => {
        if (response.ok === false) {
            throw new Error(`HTTP ${response.status}`)
        }

        return response.json()
    })

}

function unstableRequest(url) {
    const ms = Math.floor(Math.random() * (1500 - 300 + 1)) + 300
    const promise = delay(ms)

    return promise
    .then(() => {
        const randomNumber = Math.random()

        if(randomNumber < 0.2){
            throw new Error('Network error: спробуйте ще раз')
        }

        return request(url)
    })
}

function  getUsers() {
    return unstableRequest('https://jsonplaceholder.typicode.com/users')
}

function getPosts(userId) {
    const url = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`

    return unstableRequest(url)
}

function getComments(postId) {
    const url = `https://jsonplaceholder.typicode.com/comments?postId=${postId}`

    return unstableRequest(url)
}











