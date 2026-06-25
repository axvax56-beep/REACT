// React 기능과 Component 클래스를 사용하기 위해 import
import React, {Component} from "react";

//react는 Component 능력을 가진 녀석이 화면의 구성요소가 될 수 있음.
class HomeComponent extends Component{

    //일반 멤버변수
    name = 'sam' // 키워드 안에서는 let, const같은 거 쓰지말기

    //값이 변경되면 react가 자동으로 화면을 갱신해주는 Component 클래스의 아주 특별한 멤버변수
    //state로 관리될 변수가 여러개일 수 있어서 객체로 저장
    state = {
        name:'park',
        age:20
    }

    //컴포넌트가 보여줄 화면구성을 리턴해주는 기능 함수
    render(){
        return(
            <div>
                <h2>React Button click event</h2>

                /{/* 1. 버튼 클릭 이벤트 처리 (html때와 약간 다름) - 함수의 이름만 써야함.. 호출하면 안됨. 마치 함수를 등록해놓은 느낌 */}
                <button onClick={ aaa }>눌러주세요</button>
                {/* 위처럼 클릭이벤트에 반응하는 함수를 HomeComponent 클래스 밖에 놓는 것은 권장하지 않음 */}
                {/* 그래서 반응하는 함수도 가급적 클래스의 영역{}안에 멤버함수(method)로 만들어 등록하는것을 권장 */}
                {/* 멤버를 지칭할때는 this 키워드 필요 */}
                <button onClick={ this.bbb }>눌러주세요</button>
                <button onClick={ this.ccc }>눌러주세요</button>
                <button onClick={ this.ddd }>눌러주세요(react에서는 화살표를 하세요)</button>
                {/* 화살표함수로 실행할 코드가 길지 않다면 별도로 만들지말고 바로 적용 */}
                <button onClick={()=>{alert('화살표')}}>눌러주세요</button>
                <hr />

                {/* 버튼 눌렀을때 다른 요소의 글씨를 변경해보기 */}
                <p>이름: {this.name}</p>
                <button onClick={ this.changeName }>robin으로 이름 변경</button>
                <button onClick={ this.changeName2 }>robin으로 이름 변경</button>
                <hr />

                {/* state 변술을 활용하여 데이터를 변경해보기 */}
                <p>이름: {this.state.name} </p>
                <button onClick={this.changeName3}>이름변경</button>

                /{/* state.age 정보 표시하고 변경해보기 */}
                <p>나이: {this.state.age} </p>
                <button onClick={ this.changeAge }>나이 변경</button>
                <button onClick={ this.increaseAge}>나이 1 증가</button>

            </div>
        )
    }//render 함수...............

    increaseAge = () => {
        this.setState({age: this.state.age + 1})
    }

    changeAge = () => {
        //state 변수의 값 변경은 무조건 setState()함수 이용
        this.setState({age:30})
    }


    changeName3 = () => {
        //state 변수의 값 변경은 무조건 setState()라는 함수를 이용해야만 갱신됨
        this.setState({name:'hong'})
    }

    //react에서 이벤트처리용 함수는 무조건 화살표함수로
    changeName2 = () => {
        this.name = 'robin' // error는 안나지만 적용이 안됨 -> 변수를 바꿨다고 해서 화면을 다시 갱신해주지 않음
    // 화면을 다시 그리라고 명령해야함
    this.forceUpdate()
    }
    //이렇게 갱신하라고 명려하는것은 비효율적이기에 값이 변경되었을때 자동으로 화면이 갱신되는 아주 특별한 변수 state를 활용


    // 이름 변경 버튼 클릭했을때 실행될 멤버함수
    changeName = function(){
        // 기존방식과 완전히 다른 방식으로 요소의 글씨를 변경
        // 요소가 변수의 값을 보여주고 클릭되었을때 요소를 찾지 않고 변수값만 변경하면
        // 그 변수를 보여주는 요소의 글씨가 변경되도록 하는 기법(data binding 기법이라고 부름)
        this.name = 'robin' //error why? 익명함수도 객체가 될 수 있기에 this.name을 HomeComponent말고 본인changeName 함수객체의 멤버인줄 오해함
        // 그래서 this 키워드의 영향을 받지 않으려면 화살표 함수를 써야함 -> 화살표함수는 객체가 되지 않는 함수

    }

    // ex6에서 도입된 또 다른 방법: 화살표함수 -> react에서 권장!!
    ddd = () => alert('화살표 함수')

    // 함수를 선언하는 또 다른 방법: 익명함수
    ccc = function(){
        alert('익명함수')
    }

    // 멤버영역 - 클릭이벤트에 반응하는 함수(method) 만들기
    bbb(){
        alert('bbb function')
    }
}
// HomeComponent...........................................

//main.jsx에서 사용하도록 
export default HomeComponent

// 1번실습) 버튼 클릭시 반응하면 함수
function aaa(){
    alert('click')
}