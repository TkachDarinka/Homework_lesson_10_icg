import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {StatsInterface} from "../../utils/constants.ts";

interface StatsPayload { //Определяем интерфейс для полезной нагрузки (payload) действия:
    statsType: keyof StatsInterface, //statsType — ключ из StatsInterface, например, "followers" или "following"
    sum: number //sum — значение для изменения статистики (например, +1 или -1)
}

const statsSlice = createSlice({ //Создаём слайс с именем 'stats' и начальными значениями для followers и following
    name: 'stats',
    initialState: {
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats: { //Изменяем конкретное поле state на основе statsType и прибавляем sum
            reducer: (state, action: PayloadAction<StatsPayload>) => { //action: PayloadAction<StatsPayload> — объект действия (action), в котором поле payload типизировано как StatsPayload
                const res = state[action.payload.statsType] + action.payload.sum; //action.payload.statsType — ключ (строка), который указывает, какое именно свойство статистики обновлять. Это значение приходит из dispatch экшена.
                //state[action.payload.statsType] — текущее число по этому ключу, например, количество подписчиков
                //action.payload.sum — число, на которое нужно увеличить или уменьшить текущее значение; может быть положительным или отрицательным
                state[action.payload.statsType] = res >= 0 ? res : 0; //Результат не может стать меньше 0 — если меньше, устанавливаем 0
            },
            prepare: (statsType: keyof StatsInterface, sum: number) => ({ //prepare — функция, которая позволяет оформлять payload действия перед передачей в редьюсер
                payload: {statsType, sum}
            })
        }
    }
})

export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;