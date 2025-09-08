import {configureStore} from "@reduxjs/toolkit";
import user from "../features/user/userSlice.ts";
import stats from "../features/stats/statsSlice.ts";

export const store = configureStore({ //Создаётся и экспортируется объект store — хранилище Redux с помощью функции configureStore
    reducer: {
        user,
        stats
    }
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState> //Создаётся тип RootState — это тип всего состояния Redux. (то, что хранится в store). Это нужно, чтобы TypeScript понимал типы данных внутри состояния
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch //создаётся тип для функции dispatch — она запускает действия (actions) и обновляет состояние. Тип помогает использовать dispatch с подсказками и проверкой в TypeScript.

/*
В итоге этот код:
Определяет Redux-хранилище с двумя редьюсерами user и stats.
Автоматически создаёт типы для всего состояния (RootState) и функции отправки экшенов (AppDispatch), чтобы потом использовать их в типизированных хуках (например, useSelector и useDispatch с TypeScript).
 */