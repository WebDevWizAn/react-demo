import './index.css'
import { useState } from 'react';

function adfawegaw() {

    const [name, setName] = useState(true);
    const [color, setColor] = useState('');
    const colorArr = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'black', 'white', 'gray'];

    const handleClick = () => {
        setName(!name);
        setColor(colorArr[count]);
        setCount(count + 1);
        if (count === arr.length - 1) {
            setCount(0);
        }
    }

    const [count, setCount] = useState(0);
    const [arr, setArr] = useState([0, 1, 9, 3, 9, 5, 4, 1, 8, 9]);

    const changeArr = () => {
        // setArr(arr.filter((item) => item >= 3));

        let newArr = arr;

        setArr(newArr.sort((a, b) => a - b));

        setArr(arr.map((item) => item + 1))


        console.log(arr);
    }

    const [obj, setObj] = useState(() => {
        const date = new Date('2001.07.19');
        return {
            age: 18,
            name: '张三',
            Birthday: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
        }
    });

    const changeObj = () => {
        setObj({
            ...obj,
            age: obj.age + 1,
            name: '李四',
        })
    }

    const [index, setIndex] = useState(0);

    console.log('render');


    const changeIndex = () => {
        // setIndex(index + 1);
        // setIndex(index + 2);
        // setIndex(index + 3);
        // // 相同方法，多次调用只会执行最后一次，这是react的底层更新机制
        // setIndex(index + 50);

        setIndex((prve) => prve + 1)
        setIndex((prve) => prve + 1)
        setIndex((prve) => prve + 1)

        console.log(index);
    }

    return (
        <>
            <h1>useState的使用</h1>
            <hr />
            <h1>基本类型</h1>
            <h1></h1>
            <h3>Hello {name ? 'World' : 'React'}</h3>
            <button className={color} onClick={() => handleClick()}>change name</button>
            <hr />
            <h1>数组</h1>
            <h3>{JSON.stringify(arr)}</h3>
            <button onClick={() => changeArr()}>change arr</button>
            <hr />
            <h1>对象</h1>
            <h3>年龄：{obj.age}</h3>
            <h3>名称：{obj.name}</h3>
            <h3>生日：{obj.Birthday}</h3>
            <button onClick={() => changeObj()}>change obj</button>
            <hr />
            <h1>useState的底层更新机制</h1>
            <ol>
                <li>set方法是异步的，所以console.log方法是同步执行，所以打印的是更新前的值</li>
                <li>多次调用set方法会合并，只更新最后一次的结果</li>
            </ol>
            <h3>index：{index}</h3>
            <button onClick={() => changeIndex()}>change index</button>
        </>
    )
}

export default adfawegaw