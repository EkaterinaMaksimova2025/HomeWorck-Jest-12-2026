const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });

  /**Добавьте граничный случай, чтобы не спутать покрытие строки 9 с пустым массивом.
   * Пустой массив [] вообще не вызывает колбэк — строка 9 не выполняется, хотя тест "проходит". */

  it("does not throw on empty array", () => {
    const input = [];
    const output = sorting.sortByName(input);
    expect(output).toEqual([]);
  });

  it("identical book lists", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "властелин колец",
      "Волшебник изумрудного города",
    ];

    /**Ключевой случай — два одинаковых слова
     * в разном регистре:
     * ["Борис", "борис"].
     * После toLowerCase() оба станут "борис", оба if не сработают, и выполнится строка 9.
     *
     *
     * const input = ["борис", "Борис", "Анна"];
     * const result = sortByName(input);
     * assert.deepStrictEqual(result,
     * ["Анна", "борис", "Борис"]); */

    const expected = [
      "Властелин Колец",
      "властелин колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});
