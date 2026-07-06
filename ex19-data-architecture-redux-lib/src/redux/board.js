const initState = {
    boards:[
        {no:1, name:'sam', age:20},
        {no:2, name:'sam', age:20},
        {no:3, name:'sam', age:20}
    ]
}

function boardReducer(state = initState, action){
    switch(action.type){
        case 'addBoard':
            return {
                ...state,
                boards:[
                    ...state.boards,
                    {no:4, name:'new', age:20}
                ]
            };

        default:
            return state;
    }
}

export default boardReducer;