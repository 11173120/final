console.log('Javascript已連結，準備進行互動...');

let visitorname = prompt('你好，我是你的助理，請問我應該要怎麼稱呼您:');

if (visitorname === '' || visitorname === null){
    visitorname = '訪客';
}

window.alert('Hello ' + visitorname + ', 歡迎來到我的網站!');

const logoElement = document.getElementById('main-logo');
logoElement.innerText = visitorname + "'s Website";

const titleElement = document.getElementById('hero-title');
titleElement.innerHTML = `我的未來，由<span class="highlight" style="color: #38bdf8">${visitorname}</span>主宰`;

function changeColor(){
    const highlight = document.querySelector('.highlight');
    if (highlight.style.color === 'red'){
        highlight.style.color = '#38bdf8';
    } else {
        highlight.style.color = 'red';
    }
}

const SendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const aiResponse = document.getElementById('ai-response');

SendBtn.addEventListener('click', function(){
    const userMessage = userInput.value;

    if (userMessage===""){
        alert('請先輸入指令喔!')
        return;
    }

    setTimeout(function(){

        if (userMessage.includes("淺色") || userMessage.includes("白天")){
            document.body.className = "theme-light";
            aiResponse.innerText="AI助理:已為您切換至「白天淺色模式」";
        } else if (userMessage.includes("綠色") || userMessage.includes("駭客")){
            document.body.className = "theme-matrix";
            aiResponse.innerText="AI助理:已啟動「駭客模式」";
        } else if (userMessage.includes("深色") || userMessage.includes("晚上")){
            document.body.className = "";
            aiResponse.innerText="AI助理:已為您恢復至「預設深色模式」";
        } else {
            aiResponse.innerText="AI助理:我收到你的訊息「" + userMessage + "」了!不過我目前還沒有開通這樣的功能~";
        }

    }, 300);

    userInput.value = ""

});