export interface Task {
  id: number
  title: string
  catId: number
  authorId: number
  previousCatId?: number
}

export const cats = [
  { id: 1, name: 'Барсик', color: '#ffe1bd', fur: '#f99b4c' },
  { id: 2, name: 'Плюша', color: '#f8d7e4', fur: '#fffbf2' },
  { id: 3, name: 'Пиксель', color: '#d9e3ff', fur: '#9399bf' },
  { id: 4, name: 'Батон', color: '#d3efde', fur: '#c88d64' },
]

export const currentCat = cats[1]

export const initialTasks: Task[] = [
  { id: 101, title: 'Попросить открыть дверь и не войти', catId: 1, authorId: 3 },
  { id: 102, title: 'Проверить, идёт ли дождь за другим окном', catId: 1, authorId: 4 },
  { id: 103, title: 'Получить второй завтрак у другого человека', catId: 1, authorId: 2 },
  { id: 104, title: 'Протестировать новую коробку', catId: 3, authorId: 1 },
  { id: 105, title: 'Прогреть ноутбук перед созвоном', catId: 2, authorId: 3 },
  { id: 106, title: 'Поймать красную точку', catId: 4, authorId: 1 },
]
