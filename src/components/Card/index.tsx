import "./index.css";

interface Props {
    title?: string;
    subtitle?: string;
    children?: React.ReactNode;
}
const Card:React.FC<Props> = ({title, children, subtitle}) => {
    return (
        <div className="card">
            <header>
                <div><b>{title}</b></div>
                <div>{subtitle}</div>
            </header>
            <main>{children}</main>
            <footer>
                <button>确定</button>
                <button>取消</button>
            </footer>
        </div>
    );
}

export default Card;