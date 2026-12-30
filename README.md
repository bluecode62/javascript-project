<h1>Projects List</h1>

<ul>
  <li>Random Password Generator</li>
  <li>Basic Calculator</li>
  <li>New Year Countdown</li>
  <li>New Year Countdown</li>
  <li>Mordern BMI Calculator</li>
  <li>Realistic Analog Clock</li>
</ul>

<hr />

<h2>Random Password Generator</h2>
<img width="622" height="340" alt="image" src="https://github.com/user-attachments/assets/2f65891c-c670-491d-acd3-a683e9d38859" />
<img width="1275" height="619" alt="image" src="https://github.com/user-attachments/assets/33e97773-53cd-4a23-8e53-f577446b4ead" />
<br/>
<br/>

<h4>Javascript code</h4>

```javascript
const btnEl = document.querySelector(".btn"); // 버튼 초기화
const inputEl = document.getElementById("input"); // 랜덤비번창 초기화
const copyIconEl = document.querySelector(".fa-copy"); // 복사버튼 초기화
const alertContainerEl = document.querySelector(".alert-container"); // 알림창 초기화

btnEl.addEventListener("click", () => {
  createPassword();
});

copyIconEl.addEventListener("click", () => {
  copyPassword(); // 복사버튼 누를 시 copyPassword() 실행
  if (inputEl.value) { 
    alertContainerEl.classList.remove("active"); //알림창 클래스 "active" 지워서 등장
    setTimeout(() => {
      alertContainerEl.classList.add("active"); // 2000초 후 다시 클래스 "active" 붙여서 오른쪽으로 퇴장
    }, 2000);
  }
});

```

```css
.alert-container {
  position: fixed;
  width: 300px;
  height: 50px;
  background-color: lightgreen;
  right: 20px;
  bottom: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  transition: 0.4s;
}

.active.alert-container {
  right:-300px;
}
```
<p>alert-container의 css</p>
<br>

```javascript
function createPassword() {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+?:{}[]"; //숫자영문기호 준비
  const passwordLength = 14; //길이제한
  let password = ""; // 비밀번호 담을 변수
  for (let index = 0; index < passwordLength; index++) {   // 비밀번호 길이만큼
    const randomNum = Math.floor(Math.random() * chars.length); // 랜덤비번 선정
    password += chars.substring(randomNum, randomNum + 1); // 전체 문자열(chars)에서 랜덤으로 뽑은 번호 (randomNum) 위치의 글자 딱 1개를 잘라서 가져오는(추출하는) 코드
  }
  alertContainerEl.textContent = password + "copied!"; // 복사 알림창에 랜덤번호 + "copied!" 넣고 등장
  inputEl.value = password; // 비밀번호창에 표시
}

function copyPassword() {
  inputEl.select(); // 복사할 대상인 input 안의 텍스트 전체를 선택 상태로 만듦
  inputEl.setSelectionRange(0, 9999); // 바일 환경이나 특정 브라우저(특히 iOS 사파리 등)에서도 텍스트가 완벽하게 전체 선택되도록 범위를 지정해 주는 메서드. 0번 글자부터 9999번 글자(사실상 끝까지)까지 전부 선택
  navigator.clipboard.writeText(inputEl.value); // 선택된 텍스트를 실제로 클립보드(복사 공간)에 복사함
}
```
<br>

<h4>Basic Calculator</h4>


<img width="435" height="425" alt="image" src="https://github.com/user-attachments/assets/b30c3521-2c80-4764-a3eb-722a9c5be772" />
<img width="425" height="425" alt="image" src="https://github.com/user-attachments/assets/777421ce-f958-4d18-b956-b9d3a70a6e1b" />
<img width="421" height="420" alt="image" src="https://github.com/user-attachments/assets/c3386b72-f7b2-4a21-bbbb-3c590d56de2d" />


```javascript
const buttonsEl = document.querySelectorAll("button"); // 버튼 초기화
const inputFieldEl = document.getElementById("result"); // 입력값 초기화

for (let i = 0; i < buttonsEl.length; i++) {
  buttonsEl[i].addEventListener("click", () => { //번호 버튼 누를 때마다
    const buttonValue = buttonsEl[i].textContent;  // 버튼값 초기화
    if (buttonValue === "C") { // "C" 버튼값일 때
      clearResult(); // clearResult() 실행
    } else if (buttonValue === "=") { // "=" 버튼값일 때
      calculateresult(); // calculateresult() 실행
    } else {
      appendValue(buttonValue); // 아무것도 아닐 때 숫자값 표시
    }
  });
}

function clearResult() {
  inputFieldEl.value = '';  // 입력값 공백
}

function calculateresult() {
  inputFieldEl.value = eval(inputFieldEl.value); // 문자열(글자)로 되어 있는 수식("5+5" 등)을 그대로 전달받아 실제 자바스크립트 계산식으로 실행하고 그 결과를 돌려줌
}

function appendValue(buttonValue) {
  inputFieldEl.value += buttonValue; // 입력값에 버튼값 더하기
}
```


<br>

<h4>New Year Countdown</h4>

<img width="623" height="366" alt="스크린샷 2026-11-12 231141" src="https://github.com/user-attachments/assets/f491afa7-d2a9-4c41-9432-8a3f125a8a2d" />

```html
<h2>Countdown to New Year</h2>
 <div class="year">2027</div> <!-- 내년 표시 -->
  <div class="countdown">
    <div id="day">00</div> <!-- 남은 일수 -->
    <div id="hour">00</div> <!-- 남은 시간 -->
    <div id="minute">00</div> <!-- 남은 분 -->
    <div id="second">00</div> <!-- 남은 초 -->
</div>
```


```javascript
const dayEl = document.getElementById("day"); // 일수 초기화
const hourEl = document.getElementById("hour"); // 시간 초기화
const minuteEl = document.getElementById("minute"); // 분 초기화
const secondEl = document.getElementById("second"); // 초 초기화

const newYearTime = new Date("Jan 1, 2027 00:00:00").getTime(); // 내년 초기화

updateCountdown();

function updateCountdown() {
  const now = new Date().getTime(); // 현재 시각 초기화
  const gap = newYearTime - now; // 현재와 내년 시간 차이 계산 초기화

  const second = 1000; // 1초
  const minute = second * 60; // 1분
  const hour = minute * 60; // 1시간
  const day = hour * 24; // 1일

  const d = Math.floor(gap / day); // 남은 전체 시간(ms)에서 며칠(day)이 들어가고 남는지 정수로 계산
  const h = Math.floor((gap % day) / hour); // 일(day)을 제외하고 남은 시간 중에서 몇 시간(hour)인지 계산
  const m = Math.floor((gap % hour) / minute) // 시간까지 제외하고 남은 시간 중에서 몇 분(minute)인지 계산
  const s = Math.floor((gap % minute) / second); // 분까지 제외하고 남은 시간 중에서 몇 초(second)인지 계산
  dayEl.innerText = d; // html로 일 표시
  hourEl.innerText = h; // html로 시간 표시
  minuteEl.innerText = m; // html로 분 표시
  secondEl.innerText = s; // html로 초 표시
  setTimeout(updateCountdown, 1000);  // 1초(1000ms)마다 지난 후 updateCountdown 함수를 실행하여 카운트다운을 반복
}
```

<br>

<h4>Mordern BMI Calculator</h4>

<img width="642" height="541" alt="image" src="https://github.com/user-attachments/assets/9ffc3743-6490-4126-a161-ab8fd2ba0b9f" />


```html
 <div class="container">
    <h1 class="heading">Body Mass Index(BMI) Calculator</h1>
    Your Height (cm):  
    <input type="number" class="input" id="height" value="180" placeholder="Ener your height in cm"><!-- 신장 데이터 입력칸 -->
    Your Weight (kg): 
    <input type="number" class="input" id="weight" value="80" placeholder="Ener your weight in kg"> <!-- 체중 데이터 입력칸 -->
    <button class="btn" id="btn">Compute BMI</button>
    <input disabled type="text" class="input" id="bmi-result"> <!-- BMI 결과를 보여줄 곳 -->
    <h4 class="info-text">Weight Condition: <span id="weight-condition"></span></h4> <!-- BMI 저체중~비만 등의 결과 텍스트 박스 -->
  </div>
```

```javascript
const btnEl = document.getElementById('btn'); // 버튼 초기화
const bmiInputEl = document.getElementById('bmi-result'); //  BMI 결과칸 초기화 
const weightConditionEl = document.getElementById("weight-condition"); // 결과 텍스트 박스 초기화

function calculateBMI(){
 const heightValue = document.getElementById("height").value / 100; // 신장값 
 const weightValue = document.getElementById("weight").value;   // 체중값

 const bmiValue = weightValue / (heightValue * heightValue); // BMI 계산값 = 체중 / (신장 * 신장)

  bmiInputEl.value = bmiValue; // BMI값을 결과칸 박스에 초기화

  if(bmiValue < 18.5){
    weightConditionEl.innerText = "Under weight"; // 18.5보다 적으면 "저체중"
  } else if(bmiValue >= 18.5 && bmiValue <= 24.9 ){
    weightConditionEl.innerText = "Normal weight"; // 18.5보다 크면서 24.9 이하면 "정상"
  } else if(bmiValue >= 25 && bmiValue <= 29.9){
    weightConditionEl.innerText = "Overweight"; // 25보다 크면서 29.9 이하면 "과체중"
  } else if(bmiValue >= 30){
    weightConditionEl.innerText = "Obesity"; // 30 이상이면 "비만"
  }
}

btnEl.addEventListener("click", calculateBMI); // 버튼 클릭시 calculateBMI()함수 적용
```
<br>

<h4>Realistic Analog Clock</h4>

<img width="771" height="495" alt="image" src="https://github.com/user-attachments/assets/414ae927-3285-4103-bbf9-ae0db603b7ec" />

```html
<div class="clock">
    <div class="numbers"> <!-- 시간 -->
      <div class="twelve">12</div> <!-- 12시 -->
      <div class="three">3</div> <!-- 3시 -->
      <div class="six">6</div> <!-- 6시 -->
      <div class="nine">9</div> <!-- 9 -->
    </div>
    <div class="arrows"> <!-- 시계바늘  -->
      <div class="hour"></div> <!-- 시(hour)  -->
      <div class="minute"></div> <!-- 분(minute)  -->
      <div class="second"></div> <!-- 초(second)  -->
    </div>
    <!-- 시계 이미지  -->
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnbDTLCagcQ79OrKL7uWAJtcM9ajo0_JMRg1nRM_dgdw&s=10" alt="Logo img">
  </div>
```

```javascript
const hourEl = document.querySelector(".hour") // 시(hour) 시계바늘 초기화
const minuteEl = document.querySelector(".minute") // 분(minute) 시계바늘 초기화
const secondEl = document.querySelector(".second") // 초(second) 시계바늘 초기화

function updateClock(){
  const currentDate = new Date(); // 오늘 시간 초기화
  const hour = currentDate.getHours(); // 오늘 시간의 시(hour) 초기화
  const minute = currentDate.getMinutes(); // 오늘 시간의 분(minute) 초기화
  const second = currentDate.getSeconds(); // 오늘 시간의 초(second) 초기화
  const hourDeg = (hour / 12) * 360; // 시(hour) 각도 계산
  hourEl.style.transform = `rotate(${hourDeg}deg)`; // 시(hour) 시계바늘 각도 CSS
  const minuteDeg = (minute / 60) * 360; // 분(minute) 각도 계산
  minuteEl.style.transform = `rotate(${minuteDeg}deg)`; // 분(minute) 시계바늘 각도 CSS
  const secondDeg = (second / 60) * 360; // 초(second) 시계바늘 각도 CSS
  secondEl.style.transform = `rotate(${secondDeg}deg)`; // 초(second) 시계바늘 각도 CSS
}

setInterval(updateClock, 1000); // 1초마다 호출
```
