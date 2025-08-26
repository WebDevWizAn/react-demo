import ReactDom from 'react-dom/client'
import './index.css';

interface Props {
    children: React.ReactNode;
}
const Message:React.FC<Props> = ({children}) => {
    return (
        <div>
            {children}
        </div>
    )
}
interface Item {
    root: ReactDom.Root;
    messageContainer: HTMLElement;
}
const res: Item[] = [];
window.onShow = (desc: string) => {
    const messageContainer = document.createElement('div');
    messageContainer.innerText = desc;
    messageContainer.className = 'message';
    messageContainer.style.top = `${res.length * 40}px`;
    document.body.appendChild(messageContainer);
    // 容器如何关联到根节点
    const root = ReactDom.createRoot(messageContainer);
    root.render(<Message>{desc}</ Message>);

    res.push({
        root,
        messageContainer
    });

    setTimeout(() => {
        const item = res.find((item) => item.messageContainer === messageContainer)!;
        item.root.unmount();
        document.body.removeChild(messageContainer);
        res.splice(res.indexOf(item), 1);
    }, 2000);
};
// 声明扩容
declare global {
    interface Window {
        onShow: (desc: string) => void;
    }
}

export default Message;