const foods = [
    { id: 1, name: 'Рис варёный', calories: 130, protein: 2.69, fat: 0.28, carbs: 28.17 }, // 169757
    { id: 2, name: 'Авокадо', calories: 160, protein: 2, fat: 14.66, carbs: 8.53 }, // 171705
    { id: 3, name: 'Банан', calories: 89, protein: 1.09, fat: 0.33, carbs: 22.84 }, // 173944
    { id: 4, name: 'Гречка варёная', calories: 92, protein: 3.38, fat: 0.62, carbs: 19.94 }, // 170686
    { id: 5, name: 'Куриная грудка запечённая', calories: 165, protein: 31.02, fat: 3.57, carbs: 0 }, // 171477
    { id: 6, name: 'Молоко 2%', calories: 50, protein: 3.3, fat: 1.98, carbs: 4.8 }, // 172205
    { id: 7, name: 'Овсяная каша на воде', calories: 71, protein: 2.54, fat: 1.52, carbs: 12 }, // 173905
    { id: 8, name: 'Яйцо куриное вкрутую', calories: 155, protein: 12.58, fat: 10.61, carbs: 1.12 }, // 173424
    { id: 9, name: 'Лосось запечённый', calories: 206, protein: 22.1, fat: 12.35, carbs: 0 }, // 175168
    { id: 10, name: 'Креветки консервированные', calories: 100, protein: 20.42, fat: 1.36, carbs: 0 }, // 171972
    { id: 11, name: 'Яблоко с кожурой', calories: 52, protein: 0.26, fat: 0.17, carbs: 13.81 }, // 171688
    { id: 12, name: 'Апельсин', calories: 47, protein: 0.94, fat: 0.12, carbs: 11.75 }, // 169097
    { id: 13, name: 'Брокколи сырая', calories: 34, protein: 2.82, fat: 0.37, carbs: 6.64 }, // 170379
    { id: 14, name: 'Огурец свежий', calories: 15, protein: 0.65, fat: 0.11, carbs: 3.63 }, // 168409
    { id: 15, name: 'Помидор свежий', calories: 18, protein: 0.88, fat: 0.2, carbs: 3.89 }, // 170457
    { id: 16, name: 'Морковь сырая', calories: 41, protein: 0.93, fat: 0.24, carbs: 9.58 }, // 170393
    { id: 17, name: 'Йогурт натуральный', calories: 61, protein: 3.47, fat: 3.25, carbs: 4.66 }, // 171284
    { id: 18, name: 'Миндаль', calories: 579, protein: 21.15, fat: 49.93, carbs: 21.55 }, // 170567
    { id: 19, name: 'Картофель варёный', calories: 86, protein: 1.71, fat: 0.1, carbs: 20.01 }, // 170440
    { id: 20, name: 'Хлеб цельнозерновой', calories: 252, protein: 12.45, fat: 3.5, carbs: 42.71 }, // 172688

    // Крупы, макароны, хлеб и бобовые
    { id: 21, name: 'Рис белый сухой', calories: 365, protein: 7.13, fat: 0.66, carbs: 79.95 }, // 169756
    { id: 22, name: 'Рис бурый варёный', calories: 123, protein: 2.74, fat: 0.97, carbs: 25.58 }, // 169704
    { id: 23, name: 'Гречка сухая', calories: 346, protein: 11.73, fat: 2.71, carbs: 74.95 }, // 170685
    { id: 24, name: 'Овсяные хлопья сухие', calories: 379, protein: 13.15, fat: 6.52, carbs: 67.7 }, // 173904
    { id: 25, name: 'Перловка варёная', calories: 123, protein: 2.26, fat: 0.44, carbs: 28.22 }, // 170285
    { id: 26, name: 'Булгур варёный', calories: 83, protein: 3.08, fat: 0.24, carbs: 18.58 }, // 170287
    { id: 27, name: 'Кускус готовый', calories: 112, protein: 3.79, fat: 0.16, carbs: 23.22 }, // 169700
    { id: 28, name: 'Киноа варёная', calories: 120, protein: 4.4, fat: 1.92, carbs: 21.3 }, // 168917
    { id: 29, name: 'Киноа сухая', calories: 368, protein: 14.12, fat: 6.07, carbs: 64.16 }, // 168874
    { id: 30, name: 'Пшено варёное', calories: 119, protein: 3.51, fat: 1, carbs: 23.67 }, // 168871
    { id: 31, name: 'Макароны варёные', calories: 158, protein: 5.8, fat: 0.93, carbs: 30.86 }, // 168928
    { id: 32, name: 'Макароны сухие', calories: 371, protein: 13.04, fat: 1.51, carbs: 74.67 }, // 168927
    { id: 33, name: 'Лапша рисовая варёная', calories: 108, protein: 1.79, fat: 0.2, carbs: 24.01 }, // 168914
    { id: 34, name: 'Лапша яичная варёная', calories: 138, protein: 4.54, fat: 2.07, carbs: 25.16 }, // 169762
    { id: 35, name: 'Мука пшеничная', calories: 364, protein: 10.33, fat: 0.98, carbs: 76.31 }, // 169761
    { id: 36, name: 'Хлеб ржаной', calories: 259, protein: 8.5, fat: 3.3, carbs: 48.3 }, // 172684
    { id: 37, name: 'Хлеб белый', calories: 266, protein: 8.85, fat: 3.33, carbs: 49.42 }, // 174924
    { id: 38, name: 'Пита пшеничная', calories: 275, protein: 9.1, fat: 1.2, carbs: 55.7 }, // 172816
    { id: 39, name: 'Тортилья пшеничная', calories: 297, protein: 8.01, fat: 7.58, carbs: 49.27 }, // 167535
    { id: 40, name: 'Чечевица варёная', calories: 116, protein: 9.02, fat: 0.38, carbs: 20.13 }, // 172421
    { id: 41, name: 'Нут варёный', calories: 164, protein: 8.86, fat: 2.59, carbs: 27.42 }, // 173757
    { id: 42, name: 'Фасоль красная варёная', calories: 127, protein: 8.67, fat: 0.5, carbs: 22.8 }, // 175194
    { id: 43, name: 'Фасоль белая варёная', calories: 139, protein: 9.73, fat: 0.35, carbs: 25.09 }, // 175203
    { id: 44, name: 'Горох колотый варёный', calories: 118, protein: 8.34, fat: 0.39, carbs: 21.1 }, // 172429
    { id: 45, name: 'Эдамаме приготовленные', calories: 121, protein: 11.91, fat: 5.2, carbs: 8.91 }, // 168411
    { id: 46, name: 'Тофу твёрдый', calories: 144, protein: 17.27, fat: 8.72, carbs: 2.78 }, // 172475
    { id: 47, name: 'Хумус домашний', calories: 177, protein: 4.86, fat: 8.59, carbs: 20.12 }, // 172454

    // Мясо и птица
    { id: 48, name: 'Куриная грудка сырая без кожи', calories: 120, protein: 22.5, fat: 2.62, carbs: 0 }, // 171077
    { id: 49, name: 'Куриная грудка тушёная', calories: 151, protein: 28.98, fat: 3.03, carbs: 0 }, // 171478
    { id: 50, name: 'Куриная грудка на гриле', calories: 151, protein: 30.54, fat: 3.17, carbs: 0 }, // 171534
    { id: 51, name: 'Куриное бедро запечённое без кожи', calories: 179, protein: 24.76, fat: 8.15, carbs: 0 }, // 172388
    { id: 52, name: 'Куриная голень запечённая с кожей', calories: 191, protein: 23.35, fat: 10.15, carbs: 0 }, // 173612
    { id: 53, name: 'Куриное крыло запечённое с кожей', calories: 254, protein: 23.79, fat: 16.87, carbs: 0 }, // 173630
    { id: 54, name: 'Куриная печень отварная', calories: 167, protein: 24.46, fat: 6.51, carbs: 0.87 }, // 171061
    { id: 55, name: 'Индейка, грудка запечённая', calories: 147, protein: 30.13, fat: 2.08, carbs: 0 }, // 171496
    { id: 56, name: 'Говядина на гриле, постное филе', calories: 171, protein: 30.58, fat: 5.37, carbs: 0 }, // 174693
    { id: 57, name: 'Говяжий фарш 10% сырой', calories: 176, protein: 20, fat: 10, carbs: 0 }, // 174030
    { id: 58, name: 'Говяжий фарш 15% сырой', calories: 215, protein: 18.59, fat: 15, carbs: 0 }, // 171796
    { id: 59, name: 'Говяжья печень тушёная', calories: 191, protein: 29.08, fat: 5.26, carbs: 5.13 }, // 168626
    { id: 60, name: 'Сосиска говяжья разогретая', calories: 322, protein: 11.69, fat: 29.36, carbs: 2.66 }, // 174614
    { id: 61, name: 'Баранина запечённая, окорок', calories: 244, protein: 25.16, fat: 15.13, carbs: 0 }, // 174404
    { id: 62, name: 'Котлета из баранины на гриле', calories: 283, protein: 24.75, fat: 19.65, carbs: 0 }, // 172544
    { id: 63, name: 'Конина сырая', calories: 133, protein: 21.39, fat: 4.6, carbs: 0 }, // 175086
    { id: 64, name: 'Конина запечённая', calories: 175, protein: 28.14, fat: 6.05, carbs: 0 }, // 175087
    { id: 65, name: 'Свинина запечённая, вырезка', calories: 143, protein: 26.17, fat: 3.51, carbs: 0 }, // 168250
    { id: 66, name: 'Бекон запечённый', calories: 548, protein: 35.73, fat: 43.27, carbs: 1.35 }, // 167914

    // Рыба и морепродукты
    { id: 67, name: 'Лосось атлантический сырой', calories: 208, protein: 20.42, fat: 13.42, carbs: 0 }, // 175167
    { id: 68, name: 'Форель радужная запечённая', calories: 168, protein: 23.8, fat: 7.38, carbs: 0 }, // 173718
    { id: 69, name: 'Треска запечённая', calories: 105, protein: 22.83, fat: 0.86, carbs: 0 }, // 171956
    { id: 70, name: 'Скумбрия запечённая', calories: 262, protein: 23.85, fat: 17.81, carbs: 0 }, // 175120
    { id: 71, name: 'Тилапия запечённая', calories: 128, protein: 26.15, fat: 2.65, carbs: 0 }, // 175177
    { id: 72, name: 'Карп запечённый', calories: 162, protein: 22.86, fat: 7.17, carbs: 0 }, // 174185
    { id: 73, name: 'Минтай приготовленный', calories: 86.6164, protein: 19.42, fat: 0.9946, carbs: 0 }, // 173726
    { id: 74, name: 'Сельдь маринованная', calories: 262, protein: 14.19, fat: 18, carbs: 9.64 }, // 175118
    { id: 75, name: 'Тунец в собственном соку без жидкости', calories: 86, protein: 19.44, fat: 0.96, carbs: 0 }, // 173709
    { id: 76, name: 'Сардины в масле без заливки', calories: 208, protein: 24.62, fat: 11.45, carbs: 0 }, // 175139
    { id: 77, name: 'Креветки варёные', calories: 99, protein: 23.98, fat: 0.28, carbs: 0.2 }, // 175180
    { id: 78, name: 'Мидии отварные', calories: 172, protein: 23.8, fat: 4.48, carbs: 7.39 }, // 174217

    // Молочные продукты и яйца
    { id: 79, name: 'Молоко обезжиренное', calories: 35, protein: 3.37, fat: 0.18, carbs: 4.86 }, // 173432
    { id: 80, name: 'Молоко 1%', calories: 42, protein: 3.37, fat: 0.97, carbs: 4.99 }, // 170872
    { id: 81, name: 'Молоко 3,25%', calories: 61, protein: 3.15, fat: 3.27, carbs: 4.78 }, // 172217
    { id: 82, name: 'Молоко сгущённое с сахаром', calories: 321, protein: 7.91, fat: 8.7, carbs: 54.4 }, // 171275
    { id: 83, name: 'Кефир нежирный', calories: 43, protein: 3.79, fat: 1.02, carbs: 4.77 }, // 170904
    { id: 84, name: 'Йогурт греческий обезжиренный', calories: 59, protein: 10.19, fat: 0.39, carbs: 3.6 }, // 170894
    { id: 85, name: 'Йогурт греческий нежирный', calories: 73, protein: 9.95, fat: 1.92, carbs: 3.94 }, // 170903
    { id: 86, name: 'Сметана', calories: 198, protein: 2.44, fat: 19.35, carbs: 4.63 }, // 171257
    { id: 87, name: 'Сливки для взбивания', calories: 340, protein: 2.84, fat: 36.08, carbs: 2.84 }, // 170859
    { id: 88, name: 'Творог зернёный 1%', calories: 72, protein: 12.39, fat: 1.02, carbs: 2.72 }, // 173417
    { id: 89, name: 'Творог зернёный 2%', calories: 81, protein: 10.45, fat: 2.27, carbs: 4.76 }, // 172182
    { id: 90, name: 'Сыр чеддер', calories: 403, protein: 22.87, fat: 33.31, carbs: 3.37 }, // 173414
    { id: 91, name: 'Сыр моцарелла', calories: 299, protein: 22.17, fat: 22.14, carbs: 2.4 }, // 170845
    { id: 92, name: 'Сыр пармезан', calories: 392, protein: 35.75, fat: 25, carbs: 3.22 }, // 170848
    { id: 93, name: 'Сыр фета', calories: 265, protein: 14.21, fat: 21.49, carbs: 3.88 }, // 173420
    { id: 94, name: 'Сыр гауда', calories: 356, protein: 24.94, fat: 27.44, carbs: 2.22 }, // 171241
    { id: 95, name: 'Сыр рикотта', calories: 150, protein: 7.54, fat: 10.18, carbs: 7.27 }, // 170851
    { id: 96, name: 'Сыр сливочный', calories: 350, protein: 6.15, fat: 34.44, carbs: 5.52 }, // 173418
    { id: 97, name: 'Яйцо куриное сырое', calories: 143, protein: 12.56, fat: 9.51, carbs: 0.72 }, // 171287
    { id: 98, name: 'Яичный белок сырой', calories: 52, protein: 10.9, fat: 0.17, carbs: 0.73 }, // 172183
    { id: 99, name: 'Яичный желток сырой', calories: 322, protein: 15.86, fat: 26.54, carbs: 3.59 }, // 172184
    { id: 100, name: 'Яйцо жареное', calories: 196, protein: 13.61, fat: 14.84, carbs: 0.83 }, // 173423
    { id: 101, name: 'Омлет', calories: 154, protein: 10.57, fat: 11.66, carbs: 0.64 }, // 172185
    { id: 102, name: 'Яичница-болтунья', calories: 149, protein: 9.99, fat: 10.98, carbs: 1.61 }, // 172187

    // Овощи, зелень и грибы
    { id: 103, name: 'Картофель запечённый с кожурой', calories: 93, protein: 2.5, fat: 0.13, carbs: 21.15 }, // 170093
    { id: 104, name: 'Картофельное пюре с молоком и маслом', calories: 113, protein: 1.86, fat: 4.22, carbs: 16.81 }, // 168555
    { id: 105, name: 'Батат запечённый', calories: 90, protein: 2.01, fat: 0.15, carbs: 20.71 }, // 168483
    { id: 106, name: 'Капуста белокочанная свежая', calories: 25, protein: 1.28, fat: 0.1, carbs: 5.8 }, // 169975
    { id: 107, name: 'Капуста краснокочанная свежая', calories: 31, protein: 1.43, fat: 0.16, carbs: 7.37 }, // 169977
    { id: 108, name: 'Капуста квашеная', calories: 19, protein: 0.91, fat: 0.14, carbs: 4.28 }, // 169279
    { id: 109, name: 'Капуста цветная варёная', calories: 23, protein: 1.84, fat: 0.45, carbs: 4.11 }, // 170397
    { id: 110, name: 'Брокколи варёная', calories: 35, protein: 2.38, fat: 0.41, carbs: 7.18 }, // 169967
    { id: 111, name: 'Свёкла сырая', calories: 43, protein: 1.61, fat: 0.17, carbs: 9.56 }, // 169145
    { id: 112, name: 'Свёкла варёная', calories: 44, protein: 1.68, fat: 0.18, carbs: 9.96 }, // 169146
    { id: 113, name: 'Морковь варёная', calories: 35, protein: 0.76, fat: 0.18, carbs: 8.22 }, // 170394
    { id: 114, name: 'Перец болгарский красный', calories: 26, protein: 0.99, fat: 0.3, carbs: 6.03 }, // 170108
    { id: 115, name: 'Баклажан сырой', calories: 25, protein: 0.98, fat: 0.18, carbs: 5.88 }, // 169228
    { id: 116, name: 'Кабачок цукини сырой', calories: 17, protein: 1.21, fat: 0.32, carbs: 3.11 }, // 169291
    { id: 117, name: 'Тыква сырая', calories: 26, protein: 1, fat: 0.1, carbs: 6.5 }, // 168448
    { id: 118, name: 'Тыква варёная', calories: 20, protein: 0.72, fat: 0.07, carbs: 4.9 }, // 168449
    { id: 119, name: 'Кукуруза варёная', calories: 96, protein: 3.41, fat: 1.5, carbs: 20.98 }, // 169999
    { id: 120, name: 'Горошек зелёный варёный', calories: 84, protein: 5.36, fat: 0.22, carbs: 15.63 }, // 170420
    { id: 121, name: 'Фасоль стручковая варёная', calories: 35, protein: 1.89, fat: 0.28, carbs: 7.88 }, // 169141
    { id: 122, name: 'Огурец маринованный', calories: 12, protein: 0.5, fat: 0.3, carbs: 2.41 }, // 168558
    { id: 123, name: 'Редис свежий', calories: 16, protein: 0.68, fat: 0.1, carbs: 3.4 }, // 169276
    { id: 124, name: 'Лук репчатый сырой', calories: 40, protein: 1.1, fat: 0.1, carbs: 9.34 }, // 170000
    { id: 125, name: 'Лук зелёный', calories: 32, protein: 1.83, fat: 0.19, carbs: 7.34 }, // 170005
    { id: 126, name: 'Чеснок свежий', calories: 149, protein: 6.36, fat: 0.5, carbs: 33.06 }, // 169230
    { id: 127, name: 'Имбирь свежий', calories: 80, protein: 1.82, fat: 0.75, carbs: 17.77 }, // 169231
    { id: 128, name: 'Шампиньоны сырые', calories: 22, protein: 3.09, fat: 0.34, carbs: 3.26 }, // 169251
    { id: 129, name: 'Спаржа свежая', calories: 20, protein: 2.2, fat: 0.12, carbs: 3.88 }, // 168389
    { id: 130, name: 'Сельдерей свежий', calories: 14, protein: 0.69, fat: 0.17, carbs: 2.97 }, // 169988
    { id: 131, name: 'Шпинат свежий', calories: 23, protein: 2.86, fat: 0.39, carbs: 3.63 }, // 168462
    { id: 132, name: 'Руккола', calories: 25, protein: 2.58, fat: 0.66, carbs: 3.65 }, // 169387
    { id: 133, name: 'Салат айсберг', calories: 14, protein: 0.9, fat: 0.14, carbs: 2.97 }, // 169248
    { id: 134, name: 'Петрушка свежая', calories: 36, protein: 2.97, fat: 0.79, carbs: 6.33 }, // 170416
    { id: 135, name: 'Укроп свежий', calories: 43, protein: 3.46, fat: 1.12, carbs: 7.02 }, // 172233
    { id: 136, name: 'Кинза свежая', calories: 23, protein: 2.13, fat: 0.52, carbs: 3.67 }, // 169997

    // Фрукты, ягоды и сухофрукты
    { id: 137, name: 'Груша', calories: 57, protein: 0.36, fat: 0.14, carbs: 15.23 }, // 169118
    { id: 138, name: 'Виноград', calories: 69, protein: 0.72, fat: 0.16, carbs: 18.1 }, // 174683
    { id: 139, name: 'Клубника', calories: 32, protein: 0.67, fat: 0.3, carbs: 7.68 }, // 167762
    { id: 140, name: 'Черешня', calories: 63, protein: 1.06, fat: 0.2, carbs: 16.01 }, // 171719
    { id: 141, name: 'Абрикос', calories: 48, protein: 1.4, fat: 0.39, carbs: 11.12 }, // 171697
    { id: 142, name: 'Манго', calories: 60, protein: 0.82, fat: 0.38, carbs: 14.98 }, // 169910
    { id: 143, name: 'Мандарин', calories: 53, protein: 0.81, fat: 0.31, carbs: 13.34 }, // 169105
    { id: 144, name: 'Ананас', calories: 50, protein: 0.54, fat: 0.12, carbs: 13.12 }, // 169124
    { id: 145, name: 'Киви', calories: 61, protein: 1.14, fat: 0.52, carbs: 14.66 }, // 168153
    { id: 146, name: 'Ежевика', calories: 43, protein: 1.39, fat: 0.49, carbs: 9.61 }, // 173946
    { id: 147, name: 'Малина', calories: 52, protein: 1.2, fat: 0.65, carbs: 11.94 }, // 167755
    { id: 148, name: 'Голубика', calories: 57, protein: 0.74, fat: 0.33, carbs: 14.49 }, // 171711
    { id: 149, name: 'Смородина чёрная', calories: 63, protein: 1.4, fat: 0.41, carbs: 15.38 }, // 173963
    { id: 150, name: 'Клюква', calories: 46, protein: 0.46, fat: 0.13, carbs: 11.97 }, // 171722
    { id: 151, name: 'Арбуз', calories: 30, protein: 0.61, fat: 0.15, carbs: 7.55 }, // 167765
    { id: 152, name: 'Дыня канталупа', calories: 34, protein: 0.84, fat: 0.19, carbs: 8.16 }, // 169092
    { id: 153, name: 'Гранат', calories: 83, protein: 1.67, fat: 1.17, carbs: 18.7 }, // 169134
    { id: 154, name: 'Персик', calories: 39, protein: 0.91, fat: 0.25, carbs: 9.54 }, // 169928
    { id: 155, name: 'Лимон без кожуры', calories: 29, protein: 1.1, fat: 0.3, carbs: 9.32 }, // 167746
    { id: 156, name: 'Слива', calories: 46, protein: 0.7, fat: 0.28, carbs: 11.42 }, // 169949
    { id: 157, name: 'Хурма', calories: 70, protein: 0.58, fat: 0.19, carbs: 18.59 }, // 169941
    { id: 158, name: 'Грейпфрут розовый', calories: 42, protein: 0.77, fat: 0.14, carbs: 10.66 }, // 174673
    { id: 159, name: 'Финики меджул', calories: 277, protein: 1.81, fat: 0.15, carbs: 74.97 }, // 168191
    { id: 160, name: 'Курага', calories: 241, protein: 3.39, fat: 0.51, carbs: 62.64 }, // 173941
    { id: 161, name: 'Изюм тёмный без косточек', calories: 299, protein: 3.3, fat: 0.25, carbs: 79.32 }, // 168165
    { id: 162, name: 'Чернослив', calories: 240, protein: 2.18, fat: 0.38, carbs: 63.88 }, // 168162
    { id: 163, name: 'Инжир сушёный', calories: 249, protein: 3.3, fat: 0.93, carbs: 63.87 }, // 174665

    // Орехи и семена
    { id: 164, name: 'Грецкий орех', calories: 654, protein: 15.23, fat: 65.21, carbs: 13.71 }, // 170187
    { id: 165, name: 'Фундук', calories: 628, protein: 14.95, fat: 60.75, carbs: 16.7 }, // 170581
    { id: 166, name: 'Кешью сырой', calories: 553, protein: 18.22, fat: 43.85, carbs: 30.19 }, // 170162
    { id: 167, name: 'Фисташки сырые', calories: 560, protein: 20.16, fat: 45.32, carbs: 27.17 }, // 170184
    { id: 168, name: 'Арахис жареный без соли', calories: 587, protein: 24.35, fat: 49.66, carbs: 21.26 }, // 173806
    { id: 169, name: 'Арахисовая паста без соли', calories: 598, protein: 22.21, fat: 51.36, carbs: 22.31 }, // 172470
    { id: 170, name: 'Семена чиа', calories: 486, protein: 16.54, fat: 30.74, carbs: 42.12 }, // 170554
    { id: 171, name: 'Семена льна', calories: 534, protein: 18.29, fat: 42.16, carbs: 28.88 }, // 169414
    { id: 172, name: 'Кунжут', calories: 573, protein: 17.73, fat: 49.67, carbs: 23.45 }, // 170150
    { id: 173, name: 'Семечки подсолнечника очищенные', calories: 584, protein: 20.78, fat: 51.46, carbs: 20 }, // 170562
    { id: 174, name: 'Семечки тыквенные очищенные', calories: 559, protein: 30.23, fat: 49.05, carbs: 10.71 }, // 170556

    // Масла и соусы
    { id: 175, name: 'Масло сливочное несолёное', calories: 717, protein: 0.85, fat: 81.11, carbs: 0.06 }, // 173430
    { id: 176, name: 'Масло оливковое', calories: 884, protein: 0, fat: 100, carbs: 0 }, // 171413
    { id: 177, name: 'Масло подсолнечное', calories: 884, protein: 0, fat: 100, carbs: 0 }, // 171025
    { id: 178, name: 'Масло кокосовое', calories: 892, protein: 0, fat: 99.06, carbs: 0 }, // 171412
    { id: 179, name: 'Майонез', calories: 680, protein: 0.96, fat: 74.85, carbs: 0.57 }, // 171009
    { id: 180, name: 'Кетчуп', calories: 101, protein: 1.04, fat: 0.1, carbs: 27.4 }, // 168556
    { id: 181, name: 'Томатная паста без соли', calories: 82, protein: 4.32, fat: 0.47, carbs: 18.91 }, // 170459
    { id: 182, name: 'Соевый соус', calories: 53, protein: 8.14, fat: 0.57, carbs: 4.93 }, // 174277

    // Сладости, перекусы и готовые блюда
    { id: 183, name: 'Сахар', calories: 387, protein: 0, fat: 0, carbs: 99.98 }, // 169655
    { id: 184, name: 'Мёд', calories: 304, protein: 0.3, fat: 0, carbs: 82.4 }, // 169640
    { id: 185, name: 'Шоколад тёмный 70–85%', calories: 598, protein: 7.79, fat: 42.63, carbs: 45.9 }, // 170273
    { id: 186, name: 'Шоколад молочный', calories: 535, protein: 7.65, fat: 29.66, carbs: 59.4 }, // 167587
    { id: 187, name: 'Мороженое ванильное', calories: 207, protein: 3.5, fat: 11, carbs: 23.6 }, // 167575
    { id: 188, name: 'Круассан сливочный', calories: 406, protein: 8.2, fat: 21, carbs: 45.8 }, // 174987
    { id: 189, name: 'Панкейки', calories: 227, protein: 6.4, fat: 9.7, carbs: 28.3 }, // 175009
    { id: 190, name: 'Картофель фри', calories: 312, protein: 3.43, fat: 14.73, carbs: 41.44 }, // 170698
    { id: 191, name: 'Пицца с сыром', calories: 268, protein: 10.36, fat: 12.28, carbs: 29.02 }, // 170317
    { id: 192, name: 'Чизбургер с соусом', calories: 270, protein: 13.49, fat: 12.9, carbs: 25.46 }, // 170691
    { id: 193, name: 'Чипсы картофельные солёные', calories: 532, protein: 6.39, fat: 33.98, carbs: 53.83 }, // 169677

    // Напитки
    { id: 194, name: 'Вода питьевая', calories: 0, protein: 0, fat: 0, carbs: 0 }, // 173647
    { id: 195, name: 'Кофе чёрный без сахара', calories: 1, protein: 0.12, fat: 0.02, carbs: 0 }, // 171890
    { id: 196, name: 'Чай чёрный без сахара', calories: 1, protein: 0, fat: 0, carbs: 0.3 }, // 173227
    { id: 197, name: 'Чай зелёный без сахара', calories: 1, protein: 0.22, fat: 0, carbs: 0 }, // 171917
    { id: 198, name: 'Сок апельсиновый свежевыжатый', calories: 45, protein: 0.7, fat: 0.2, carbs: 10.4 }, // 169098
    { id: 199, name: 'Сок яблочный без добавления сахара', calories: 46, protein: 0.1, fat: 0.13, carbs: 11.3 }, // 173933
    { id: 200, name: 'Кола с сахаром', calories: 42, protein: 0, fat: 0.25, carbs: 10.36 }, // 174852
];

export default foods;
