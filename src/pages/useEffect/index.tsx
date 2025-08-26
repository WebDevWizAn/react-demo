import { useState, useEffect } from 'react'
import styles from './index.module.css'

interface props {
  index: number;
  setIndex: (index: number) => void;
}

const Children: React.FC<props> = ({ index, setIndex }) => {

  useEffect(() => {
    console.log("子组件渲染完成");
    console.log("子组件更新完成");
    return () => {
      console.log("子组件卸载前执行");
    }
  }, [index])

  const updateChildren = () => {
    setIndex(index + 1);
  }

  return (
    <div>
      <h1 className={styles.title}>子组件{index}</h1>
      <input type="number" value={index} onChange={(e) => setIndex(Number(e.target.value))} max={100} min={0} /><br /><br />
      <button onClick={() => updateChildren()}>更新子组件</button>
    </div>
  )
}

interface Iuser {
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
}

const useEffectPage = () => {

  const alertTotal = () => {
    let count1 = prompt('请输入第一个数');
    let count2 = prompt('请输入第二个数');

    window.onShow(String(Number(count1) + Number(count2)))
  }

  let obj = {
    name: '张三'
  }

  const changeObj = (obj: any) => {
    const newObj = window.structuredClone(obj); // 深拷贝
    newObj.name = '李四';
    return newObj;
  }

  // console.log('初始值:', obj);
  // let newObj = changeObj(obj);
  // console.log('原对象:', obj, '新对象:', newObj);

  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');
  const [showFlg, setShowFlg] = useState(true);
  const [renderingFlg, setRenderingFlg] = useState(true);
  const [index, setIndex] = useState(0);

  const [user, setUser] = useState<Iuser | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState('1');

  useEffect(() => {
    // let app = document.getElementById('app');
    // app.innerHTML = 'hello world';
    // console.log(app);

    // fetch('https://api.github.com/users/WebDevWizAn').then(res => res.json()).then(res => {
    //   console.log(res);
    // })

    // 执行时机
    // DidMount 组件渲染完成后执行
    // DidUpdate 组件更新完成后执行
    setLoading(true);

    let qaer = setTimeout(() => {

      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(res => res.json()).then(res => {
        setUser(res);
        console.log(res);

        setLoading(false);
      });
    }, 500);

    console.log("父组件渲染完成");
    console.log("父组件更新完成");
    return () => {
      // DidUnmount 组件卸载前执行
      console.log("父组件卸载前执行");
      clearTimeout(qaer);
    }

  }, [userId]);

  return (
    <div>
      <h1>useEffect的使用</h1>
      <hr />
      <button onClick={() => alertTotal()}>加总数</button>
      <hr />
      <h3>名称：{obj.name}</h3>
      <button onClick={() => changeObj(obj)}>修改名称</button>
      <hr />
      <div id='app'>
        <h3>count: {count}</h3>
        <h3>name: {name}</h3>
        <button onClick={() => setCount(count + 1)}>修改count</button>
        &nbsp;&nbsp;
        <button onClick={() => setName("李四")}>修改name</button>
        <br /><br />
        <button onClick={() => setShowFlg(!showFlg)}>切换子组件显示状态：{showFlg ? '隐藏' : '显示'}</button>
        &nbsp;&nbsp;
        <button onClick={() => setRenderingFlg(!renderingFlg)}>切换子组件渲染状态：{renderingFlg ? '渲染' : '不渲染'}</button>
      </div>
      <hr />
      index: {index} <button onClick={() => setIndex(index + 1)}>index++</button>
      <div style={showFlg ? { display: 'block' } : { display: 'none' }}>
        {renderingFlg && <Children index={index} setIndex={setIndex} />}
      </div>
      <hr />
      <ol>
        <h3>React组件生命周期</h3>
        <li>组件挂载后➡执行setup</li>
        <li>组件依赖更新后➡执行clearup➡执行setup</li>
        <li>组件卸载前右箭头执行clearup</li>
      </ol>

      <ol>
        <h3>注意事项</h3>
        <li>依赖项更新时会先执行clearup再执行setup</li>
        <li>useEffect第二个参数为空数组时setup只会在组件挂载时执行一次</li>
        <li>clearup会在组件卸载时执行一次</li>
        <li>React组件生命周期：组件挂载→setup依赖更新</li>
      </ol>

      <ol>
        <h3>使用场景</h3>
        <li>清除定时器</li>
        <li>清除订阅</li>
        <li>清除事件监听</li>
        <li>手动修改ref</li>
        <li>防抖</li>
      </ol>
      <hr />
      <h3>模拟使用场景（请求防抖）</h3>
      <div>
        <div><b>用户id：</b><input type="text" value={userId} onChange={(e) => setUserId(e.target.value)} /></div>
        <div><b>用户名称：</b>{loading ? <span>加载中...</span> : user?.name}</div>
        <div><b>用户邮箱：</b>{loading ? <span>加载中...</span> : user?.email}</div>
        <div><b>用户名：</b>{loading ? <span>加载中...</span> : user?.username}</div>
        <div><b>电话：</b>{loading ? <span>加载中...</span> : user?.phone}</div>
        <div><b>网站：</b>{loading ? <span>加载中...</span> : user?.website}</div>
      </div>
    </div>
  )
}

export default useEffectPage;