let inputElement = document.querySelector('.text')
let profilePicure = 'profile'
const username = localStorage.getItem('username');

console.log(username);
function getMessageInput(event) {
    if (event.key === 'Enter') {
        if (inputElement.value !== '') {
            const messageDiv = document.createElement('div')
            const userDiv = document.createElement('div')
            messageDiv.classList.add('message')
            userDiv.classList.add('username')
            messageDiv.innerText = inputElement.value
            userDiv.innerText = username
            document.querySelector('.js-chat').appendChild(userDiv)
            document.querySelector('.js-chat').appendChild(messageDiv)


            inputElement.value = ''
        }

    }

}

function isUserTyping(event) {
    if (event.key) {
        document.querySelector('.js-typing').innerHTML = `${username} is typing...`
        if (event.key === 'Enter') {
            document.querySelector('.js-typing').innerHTML = ''
        }
        if (inputElement.value === '') {
            document.querySelector('.js-typing').innerHTML = ''
        }
        if (event.key === 'Backspace') {
            document.querySelector('.js-typing').innerHTML = ''
        }
    }
}

let numberTopics = 0 // only in console
let topicNumber = 0
const topicName = document.querySelector('.topic-name')
function createTopic() {


    const topicsContainer = document.querySelector('.topics-container')

    const newTopic = document.createElement('div')

    const textInput = document.querySelector('.text')

    let topicID = `name${topicNumber + 1}`


    newTopic.classList.add('topics')
    newTopic.innerHTML = `${topicID} <img src="index/pictures/484662.png" class="delete-topic-icon" onclick="deleteTopic(this)">`
    topicNumber += 1
    document.querySelector('.topics-container').appendChild(newTopic)
    numberTopics += 1
    console.log(numberTopics)
    newTopic.onclick = function () {
        if (newTopic.classList.contains('topics-selected')) {
            newTopic.classList.remove('topics-selected')
            topicName.innerHTML = ''
        } else {
            newTopic.classList.add('topics-selected')
            topicName.innerText = topicID
        }

    }

}

function deleteTopic(imgElement) {
    numberTopics -= 1
    console.log(numberTopics)
    imgElement.parentElement.remove();
    topicName.innerHTML = ''
    event.stopPropagation();
}




document.querySelector('.profile-container').innerHTML = `<img src="index/pictures/${profilePicure}.png" class="profile-picture">`