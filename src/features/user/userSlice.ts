import {createSlice} from "@reduxjs/toolkit";

const userSlice = createSlice({ //Создаём слайс userSlice с именем user
    name: 'user',
    initialState: { //initialState задаёт начальное состояние — имя и ссылка на аватар
        name: 'Monster',
        avatar: "https://gravatar.com/avatar/000?d=monsterid"
    },
    reducers: { //В reducers описываем две функции
        changeAvatar: (state, action) => { //changeAvatar: меняет аватар, если в action.payload есть новое значение, иначе оставляет старое.
            state.avatar = action.payload || state.avatar
        },
        changeName: (state, action) => { //changeName: меняет имя при передаче нового, или оставляет старое
            state.name = action.payload || state.name
        }
    }
})

export const {changeAvatar, changeName} = userSlice.actions; //Экспортируем сгенерированные action creators — функции для вызова этих экшенов в коде (например, dispatch(changeName("NewName")))
export default userSlice.reducer; //Экспортируем сам редьюсер, чтобы подключить его к Redux‑хранилищу