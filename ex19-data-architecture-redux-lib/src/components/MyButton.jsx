import { useDispatch } from "react-redux";

function MyButton(){

    const dispatch = useDispatch();   // () 추가

    return (
        <button
            onClick={() => dispatch({ type: 'reset', payload: 0 })}
            style={{ width:'100%', padding:10, boxSizing:'border-box' }}
        >
            0으로 리셋
        </button>
    );
}

export default MyButton;