import { Component } from "react";
import MyComponent2 from "./components/MyComponent2";
import MyComponent3 from "./components/MyComponent3";
import MyInput from "./components/MyInput";
import MyButton from "./components/MyButton";

class Home extends Component{
    render(){
        return(
            <>
                <h2>Custom Component</h2>

                {/* 리액트는 화면의 일부영역을 별도의 컴포넌트로 분리하여 조립하여 구성하는 것이 가능 */}
                {/* 1. 별도의 컴포넌트 조각 만들기 Home.jsx 안에 또 다른 컴포넌트를 제작해보기 */}
                <MyComponent></MyComponent>
                <MyComponent/>

                {/* 2. 다른 문서에서도 재사용하게 하고싶다면 별도의 .jsx로 화면조각을 만드는 것이 좋음 */}
                <MyComponent2></MyComponent2>

                {/* 3. 컴포넌트를 재사용할때 매번 같은 글씨만 보이는것은 효용성이 없어보임. */}
                {/* 그래서 컴포넌트를 재사용할때 데이터를 속성property으로 전달 */}
                <MyComponent3 name='sam' age='20' color='red'></MyComponent3>
                <MyComponent3 name='robin'age='25' color='green'></MyComponent3>
                {/* 혹 속성들을 안주면 */}
                <MyComponent3></MyComponent3>

                {/* 4/ 컴포넌트에 전달할 값들이 여러개일때 컴포넌트 안에서 속성들을 한번에 알아서 사용하기*/}
                <MyInput type='text' size= '10' placeholder = '닉네임입력' readOnly></MyInput>
                <MyInput type='password' size = '20' placeholder = '비밀번호 입력' autoFocus></MyInput>
                <hr />

                {/* 5. 컴포넌트의 props로 함수를 전달할 수도 있음 */}
                <MyButton label='A를 선택' aaa={this.actionA}></MyButton>
                <MyButton label='B를 선택' aaa={this.actionB}></MyButton>
                <hr />

                {/* 컴포넌트들 간의 데이터 처리 */}
            </>
        )
    }// render.................................

    actionA = () => alert('전화를 겁니다')
    actionB = () => alert('이메일을 보냅니다.')

}// Home......................................................
export default Home

// 나만의 UI조각 만들기
class MyComponent extends Component{
    render(){
        return(
            <div>
                <p>this is my component</p>
                <button>BUTTON</button>
            </div>
        )
    }
}